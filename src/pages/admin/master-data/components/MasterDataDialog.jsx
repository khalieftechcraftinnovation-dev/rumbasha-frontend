import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import {
  FForm,
  FieldGrid,
  FInput,
  FSelect,
  FSwitch,
  fullWidth,
  useForm,
  useFormSubmit,
  useWatch
} from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { branchService, masterDataService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import { BRANCH, KINDS, PARENT_CHAIN, PARENT_LABEL, parentName } from '../constants'

const Footer = styled.div`
  gap: 8px;
  display: flex;
  justify-content: flex-end;
`

const Context = styled.p`
  margin-bottom: 16px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  color: ${({ theme }) => theme.colors.subtle};
`

const required = (label) => ({ required: true, message: `${label} wajib diisi` })
const orNull = (value) => (typeof value === 'string' ? value.trim() || null : (value ?? null))

/** Pilihan untuk satu langkah induk, mis. semua bab milik satu bidang materi. */
function useParentOptions(type, parentId, enabled) {
  const { data, loading, error } = useFetch(
    () =>
      enabled
        ? masterDataService
            .list({ type, parent_id: parentId || undefined, per_page: 100, status: 'active' })
            .then((res) => res.data)
        : Promise.resolve([]),
    [type, parentId, enabled]
  )
  const options = (data ?? []).map((r) => ({
    value: r.id,
    // Bidang materi dengan nama sama bisa ada di beberapa kelas
    label: r.grade?.name ? `${r.name} · ${r.grade.name}` : r.name
  }))
  return { options, loading, error }
}

function ParentStep({ form, index, type, wide }) {
  const previous = useWatch(`parent${index - 1}`, form)
  const enabled = index === 0 || Boolean(previous)
  const { options, loading, error } = useParentOptions(type, previous, enabled)
  return (
    <FSelect
      name={`parent${index}`}
      label={PARENT_LABEL[type]}
      allowClear={false}
      loading={loading}
      disabled={!enabled}
      options={options}
      rules={[required(PARENT_LABEL[type])]}
      extra={error && `Gagal memuat: ${errorText(error)}`}
      style={wide ? fullWidth : undefined}
    />
  )
}

function GradeSelect() {
  const { data, loading, error } = useFetch(
    () => masterDataService.list({ type: 'grade', per_page: 100 }).then((res) => res.data),
    []
  )
  const options = (data ?? []).map((g) => ({
    value: g.id,
    label: [g.education_level?.name, g.name].filter(Boolean).join(' · ')
  }))
  return (
    <FSelect
      name="grade_id"
      label="Kelas"
      allowClear={false}
      loading={loading}
      options={options}
      rules={[required('Kelas')]}
      extra={error && `Gagal memuat: ${errorText(error)}`}
    />
  )
}

function Body({ record, defaultKind, onClose, onSaved }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const editing = Boolean(record)
  const kind = useWatch('kind', form) ?? defaultKind
  const chain = editing ? [] : (PARENT_CHAIN[kind] ?? [])
  const system = Boolean(record?.is_system)

  // Error validasi backend ditempel ke field-nya
  const showError = ({ errors = [], message: fallback }) => {
    const known = Object.keys(form.getFieldsValue(true))
    const fields = []
    const rest = []
    errors.forEach((e) => {
      const raw = String(e.field ?? '')
      const name = raw === 'parent_id' ? `parent${chain.length - 1}` : raw
      if (known.includes(name)) fields.push({ name, errors: [e.message] })
      else rest.push(e.message)
    })
    form.setFields(fields)
    if (rest.length) setError(rest.join(' '))
    else if (!fields.length) setError(fallback)
  }

  const submit = async (v) => {
    setError(null)
    setSaving(true)
    try {
      const status = v.status ? 'active' : 'inactive'
      const sortOrder = v.sort_order === '' ? null : Number(v.sort_order)
      const branch = editing ? record.isBranch : kind === BRANCH
      if (branch) {
        const payload = { name: v.name.trim(), status }
        if (editing) await branchService.update(record.id, payload)
        else await branchService.create(payload)
      } else if (editing) {
        await masterDataService.update(record.id, {
          name: v.name.trim(),
          code: orNull(v.code),
          // Wajib di backend, jadi urutan lama dipakai kalau dikosongkan
          sort_order: sortOrder ?? record.sort_order,
          status
        })
      } else {
        await masterDataService.create({
          type: KINDS[kind].type,
          name: v.name.trim(),
          code: orNull(v.code),
          parent_id: chain.length ? v[`parent${chain.length - 1}`] : undefined,
          grade_id: kind === 'bidang' ? v.grade_id : undefined,
          sort_order: sortOrder,
          status
        })
      }
      message.success(editing ? 'Perubahan disimpan.' : 'Data ditambahkan.')
      onSaved()
      onClose()
    } catch (e) {
      showError(e)
      setSaving(false)
    }
  }

  const clearFrom = (index) =>
    form.resetFields([...Array(4 - index).keys()].map((i) => `parent${index + i}`))

  const { run, formProps } = useFormSubmit(form, submit)
  return (
    <FForm
      form={form}
      {...formProps}
      onValuesChange={(changed) => {
        if ('kind' in changed) {
          clearFrom(0)
          form.resetFields(['grade_id'])
        }
        const step = Object.keys(changed).find((k) => /^parent\d$/.test(k))
        if (step) clearFrom(Number(step.slice(6)) + 1)
      }}
      initialValues={{
        kind: defaultKind,
        name: record?.name ?? '',
        code: record?.code ?? '',
        sort_order: record?.sort_order ?? '',
        status: record ? record.status === 'active' : true
      }}
    >
      {editing && (
        <Context>
          {record.type_label}
          {parentName(record) && ` · ${parentName(record)}`}
          {system && ' · Data sistem: hanya nama dan urutan yang bisa diubah.'}
        </Context>
      )}
      <FieldGrid>
        {!editing && (
          <FSelect
            name="kind"
            label="Tipe"
            allowClear={false}
            showSearch={false}
            style={fullWidth}
            options={Object.entries(KINDS).map(([value, k]) => ({ value, label: k.label }))}
          />
        )}
        {chain.map((type, i) => (
          <ParentStep key={`${kind}-${type}`} form={form} index={i} type={type} />
        ))}
        {!editing && kind === 'bidang' && <GradeSelect />}
        <FInput name="name" label="Nama" rules={[required('Nama')]} style={fullWidth} />
        {(editing ? !record.isBranch : kind !== BRANCH) && (
          <>
            <FInput name="code" label="Kode" extra="Opsional, unik per tipe." disabled={system} />
            <FInput
              name="sort_order"
              label="Urutan"
              type="number"
              min={1}
              extra={editing ? undefined : 'Kosong = paling akhir.'}
            />
          </>
        )}
        <FSwitch name="status" label="Aktif" disabled={system} />
      </FieldGrid>
      {error && <ErrorNote>{error}</ErrorNote>}
      <Footer>
        <Button variant="outline" onClick={onClose}>
          Batal
        </Button>
        <Button onClick={run} disabled={saving}>
          {saving ? 'Menyimpan…' : 'Simpan'}
        </Button>
      </Footer>
    </FForm>
  )
}

/** record kosong = tambah data baru, bertipe defaultKind. */
export default function MasterDataDialog({ open, onClose, record, defaultKind, onSaved }) {
  return (
    <DataModal
      open={open}
      onClose={onClose}
      title={record ? 'Edit master data' : 'Tambah master data'}
    >
      {open && (
        <Body
          key={record?.id ?? 'new'}
          record={record}
          defaultKind={defaultKind}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </DataModal>
  )
}
