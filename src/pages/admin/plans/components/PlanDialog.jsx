import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import {
  FCheckboxGroup,
  FForm,
  FieldGrid,
  FInput,
  FInputNumber,
  FSelect,
  FSwitch,
  FTextArea,
  fullWidth,
  useForm,
  useFormSubmit,
  useWatch
} from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { coinPackageService, dropdownService, planService } from '@/services'
import { errorText, toOptions } from '@/shared/admin/apiHelpers'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import { FEATURES, KINDS, MAX_HIGHLIGHTS } from '../constants'

const Footer = styled.div`
  gap: 8px;
  display: flex;
  justify-content: flex-end;
`

const required = (label) => ({ required: true, message: `${label} wajib diisi` })
const orNull = (value) => (typeof value === 'string' ? value.trim() || null : (value ?? null))
const KIND_OPTIONS = Object.entries(KINDS).map(([value, k]) => ({ value, label: k.label }))

// Nama field error backend -> nama field di form
const FIELD_MAP = { features: 'features_list', highlights: 'highlights_text' }

const initialValues = (kind, record) =>
  kind === 'coin'
    ? {
        kind,
        name: record?.name ?? '',
        coin_amount: record?.coin_amount,
        price: record?.price,
        description: record?.description ?? '',
        sort_order: record?.sort_order ?? 0,
        status: record ? record.status === 'active' : true
      }
    : {
        kind,
        name: record?.name ?? '',
        description: record?.description ?? '',
        education_level_id: record?.education_level?.id,
        monthly_coin: record?.monthly_coin ?? 0,
        is_featured: Boolean(record?.is_featured),
        price_monthly: record?.prices?.monthly ?? undefined,
        strike_price_monthly: record?.prices?.strike_monthly ?? undefined,
        price_semester: record?.prices?.semester ?? undefined,
        price_yearly: record?.prices?.yearly ?? undefined,
        features_list: FEATURES.filter((f) => record?.features?.[f.value]).map((f) => f.value),
        highlights_text: (record?.highlights ?? []).join('\n'),
        sort_order: record?.sort_order ?? 0,
        status: record ? record.status === 'active' : true
      }

const coinPayload = (v) => ({
  name: v.name.trim(),
  coin_amount: v.coin_amount,
  price: v.price,
  description: orNull(v.description),
  sort_order: v.sort_order ?? 0,
  status: v.status ? 'active' : 'inactive'
})

const planPayload = (v) => ({
  name: v.name.trim(),
  description: orNull(v.description),
  education_level_id: v.education_level_id ?? null,
  monthly_coin: v.monthly_coin ?? 0,
  is_featured: Boolean(v.is_featured),
  // Kosong = periode itu tidak dijual
  price_monthly: v.price_monthly ?? null,
  strike_price_monthly: v.strike_price_monthly ?? null,
  price_semester: v.price_semester ?? null,
  price_yearly: v.price_yearly ?? null,
  features: Object.fromEntries(FEATURES.map((f) => [f.value, v.features_list.includes(f.value)])),
  highlights: String(v.highlights_text ?? '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean),
  sort_order: v.sort_order ?? 0,
  status: v.status ? 'active' : 'inactive'
})

function CoinFields() {
  return (
    <FieldGrid>
      <FInput
        name="name"
        label="Nama paket"
        maxLength={100}
        rules={[required('Nama paket')]}
        style={fullWidth}
      />
      <FInputNumber
        name="coin_amount"
        label="Jumlah coin"
        min={1}
        max={1000000}
        rules={[required('Jumlah coin')]}
      />
      <FInputNumber name="price" label="Harga (Rp)" min={0} rules={[required('Harga')]} />
      <FInput name="description" label="Deskripsi" maxLength={150} style={fullWidth} />
      <FInputNumber name="sort_order" label="Urutan" min={0} />
      <FSwitch name="status" label="Aktif" />
    </FieldGrid>
  )
}

function SubscriptionFields({ levels }) {
  return (
    <FieldGrid>
      <FInput name="name" label="Nama paket" maxLength={100} rules={[required('Nama paket')]} />
      <FSelect
        name="education_level_id"
        label="Sasaran jenjang"
        placeholder="Semua jenjang"
        loading={levels.loading}
        options={toOptions(levels.data)}
        extra={
          levels.error ? `Gagal memuat: ${errorText(levels.error)}` : 'Kosong = semua jenjang.'
        }
      />
      <FTextArea name="description" label="Deskripsi" rows={2} style={fullWidth} />
      <FInputNumber name="price_monthly" label="Harga per bulan (Rp)" min={0} />
      <FInputNumber
        name="strike_price_monthly"
        label="Harga coret per bulan (Rp)"
        min={0}
        extra="Harus lebih mahal dari harga bulanan."
      />
      <FInputNumber name="price_semester" label="Harga per semester (Rp)" min={0} />
      <FInputNumber
        name="price_yearly"
        label="Harga per tahun (Rp)"
        min={0}
        extra="Kosongkan harga periode yang tidak dijual. Minimal satu harga."
      />
      <FCheckboxGroup
        name="features_list"
        label="Akses yang dibuka"
        options={FEATURES}
        rules={[{ required: true, type: 'array', min: 1, message: 'Pilih minimal satu akses' }]}
        style={fullWidth}
      />
      <FTextArea
        name="highlights_text"
        label="Poin keunggulan"
        rows={3}
        extra={`Satu poin per baris, maksimal ${MAX_HIGHLIGHTS}.`}
        style={fullWidth}
      />
      <FInputNumber
        name="monthly_coin"
        label="Bonus coin per bulan"
        min={0}
        extra="Bulan pertama masuk saat paket diberikan."
      />
      <FInputNumber name="sort_order" label="Urutan" min={0} />
      <FSwitch name="is_featured" label="Tandai unggulan" />
      <FSwitch name="status" label="Aktif" />
    </FieldGrid>
  )
}

function Body({ record, defaultKind, onClose, onSaved }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const editing = Boolean(record)
  const kind = useWatch('kind', form) ?? defaultKind
  const levels = useFetch(() => dropdownService.get('education_level'), [])

  // Error validasi backend ditempel ke field-nya
  const showErrors = ({ errors = [], message: fallback }) => {
    const known = Object.keys(form.getFieldsValue(true))
    const fields = []
    const rest = []
    errors.forEach((e) => {
      const raw = String(e.field ?? '')
      const name = FIELD_MAP[raw] ?? raw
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
      if (kind === 'coin') {
        const payload = coinPayload(v)
        if (editing) await coinPackageService.update(record.id, payload)
        else await coinPackageService.create(payload)
      } else {
        const payload = planPayload(v)
        if (editing) await planService.update(record.id, payload)
        else await planService.create(payload)
      }
      message.success(editing ? 'Perubahan disimpan.' : 'Paket ditambahkan.')
      onSaved()
      onClose()
    } catch (e) {
      showErrors(e)
      setSaving(false)
    }
  }

  const { run, formProps } = useFormSubmit(form, submit)
  return (
    <FForm
      form={form}
      {...formProps}
      // Mengganti jenis memuat ulang nilai awal jenis itu
      onValuesChange={(changed) => {
        if ('kind' in changed) {
          form.resetFields()
          form.setFieldsValue(initialValues(changed.kind, null))
          setError(null)
        }
      }}
      initialValues={initialValues(defaultKind, record)}
    >
      {!editing && (
        <FieldGrid>
          <FSelect
            name="kind"
            label="Jenis paket"
            allowClear={false}
            showSearch={false}
            options={KIND_OPTIONS}
          />
        </FieldGrid>
      )}
      {kind === 'coin' ? <CoinFields /> : <SubscriptionFields levels={levels} />}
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

/** record kosong = paket baru. */
export default function PlanDialog({ open, onClose, record, defaultKind, onSaved }) {
  return (
    <DataModal
      open={open}
      onClose={onClose}
      size="lg"
      title={record ? `Edit ${record.name}` : 'Tambah paket'}
    >
      {open && (
        <Body
          key={record ? `${record.kind}-${record.id}` : 'new'}
          record={record}
          defaultKind={record?.kind ?? defaultKind}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </DataModal>
  )
}
