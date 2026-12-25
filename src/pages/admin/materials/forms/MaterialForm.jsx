import { App } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import {
  FForm,
  FInput,
  FInputNumber,
  FSelect,
  FTextArea,
  scrollToError,
  useForm,
  useFormSubmit
} from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { dropdownService, learningModuleService } from '@/services'
import { errorText, toOptions } from '@/shared/admin/apiHelpers'
import Block from '@/shared/admin/components/Block'
import DropArea from '@/shared/admin/components/DropArea'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import PlacementFields, {
  clearPlacementBelow,
  placementIds
} from '@/shared/admin/components/PlacementFields'
import { PLACEMENT } from '@/shared/admin/usePlacementOptions'
import { Button } from '@/shared/ui'

import { MAX_PDF_MB, placementOf } from '../constants'

const Wrapper = styled.div`
  .form-actions {
    gap: 8px;
    margin-bottom: 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
  }
  .file-current {
    margin-top: 12px;
    gap: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.ink};
  }
`

const megabytes = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`
const orUndefined = (value) => (typeof value === 'string' ? value.trim() || undefined : value)

export default function MaterialEditor({ record }) {
  const navigate = useNavigate()
  const { message } = App.useApp()
  const [form] = useForm()
  const [file, setFile] = useState(null)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const plans = useFetch(() => dropdownService.get('subscription_plan'), [])

  const pickFile = (f) => {
    if (!f) return
    // Backend membaca jenis dari isi file; ini hanya pemeriksaan awal supaya cepat
    if (f.type !== 'application/pdf') return setError('File harus berformat PDF.')
    if (f.size > MAX_PDF_MB * 1024 * 1024) return setError(`Ukuran file maksimal ${MAX_PDF_MB} MB.`)
    setError(null)
    return setFile(f)
  }

  const openCurrent = async () => {
    try {
      const blob = await learningModuleService.file(record.id)
      window.open(URL.createObjectURL(blob), '_blank')
    } catch (e) {
      message.error(errorText(e))
    }
  }

  // Error validasi backend ditempel ke field-nya (mis. subject_id -> placement.subject_id)
  const showErrors = ({ errors = [], message: fallback }) => {
    const known = ['name', 'description', 'page_count', 'plan_ids']
    const fields = []
    const rest = []
    errors.forEach((e) => {
      const name = String(e.field ?? '')
      if (known.includes(name)) fields.push({ name, errors: [e.message] })
      else if (PLACEMENT.includes(name))
        fields.push({ name: ['placement', name], errors: [e.message] })
      else rest.push(e.message)
    })
    form.setFields(fields)
    if (rest.length) setError(rest.join(' '))
    else if (!fields.length) setError(fallback)
    return fields[0]?.name
  }

  // Dipanggil useFormSubmit setelah semua aturan form lolos
  const save = async (_values, status = 'published') => {
    setError(null)
    if (!record && !file) {
      setError('File PDF wajib diunggah.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const v = form.getFieldsValue(true)
    const p = v.placement ?? {}
    const payload = {
      name: v.name.trim(),
      description: orUndefined(v.description),
      // Kosong = dihitung backend dari isi PDF
      page_count: v.page_count || undefined,
      subject_id: p.subject_id,
      subject_field_id: p.subject_field_id,
      chapter_id: p.chapter_id,
      subchapter_id: p.subchapter_id,
      topic_id: p.topic_id,
      plan_ids: v.plan_ids,
      status,
      file: file ?? undefined
    }
    setSaving(true)
    try {
      if (record) await learningModuleService.update(record.id, payload)
      else await learningModuleService.create(payload)
      message.success(status === 'draft' ? 'Draf disimpan.' : 'Materi disimpan.')
      navigate('/admin/materials')
    } catch (e) {
      // Error milik satu field: gulir ke field itu; selain itu pesan ada di atas halaman
      if (!scrollToError(form, showErrors(e))) window.scrollTo({ top: 0, behavior: 'smooth' })
      setSaving(false)
    }
  }

  const { run, formProps } = useFormSubmit(form, save, {
    onInvalid: () => setError('Periksa kembali isian yang ditandai.')
  })

  return (
    <FForm
      form={form}
      {...formProps}
      onValuesChange={(changed) => clearPlacementBelow(form, changed)}
      initialValues={{
        name: record?.name ?? '',
        description: record?.description ?? '',
        page_count: record?.file?.page_count ?? undefined,
        plan_ids: (record?.plans ?? []).map((p) => p.id ?? p),
        placement: placementIds(placementOf(record ?? {}))
      }}
    >
      <Wrapper className="page-content">
        <div className="form-actions">
          <Button variant="ghost" to="/admin/materials">
            Batal
          </Button>
          <Button variant="secondary" disabled={saving} onClick={() => run('draft')}>
            Simpan sebagai draf
          </Button>
          <Button onClick={() => run('published')} disabled={saving}>
            {saving ? 'Menyimpan…' : record?.status === 'published' ? 'Simpan' : 'Publish'}
          </Button>
        </div>
        {error && <ErrorNote>{error}</ErrorNote>}
        <Block title="Letak materi" hint="Menentukan posisi PDF di filter level siswa.">
          <PlacementFields form={form} required={4} />
        </Block>
        <Block title="Info PDF" hint="Judul dan deskripsi singkat.">
          <FInput
            name="name"
            label="Judul PDF"
            extra="Dipakai juga untuk pencarian siswa."
            placeholder="Contoh: Penjumlahan Pecahan"
            maxLength={200}
            rules={[{ required: true, message: 'Judul PDF wajib diisi' }]}
          />
          <FTextArea
            name="description"
            label="Deskripsi"
            placeholder="Tampil di bawah judul pada halaman Modul."
            maxLength={5000}
          />
          <FSelect
            name="plan_ids"
            label="Tersedia di paket"
            mode="multiple"
            loading={plans.loading}
            options={toOptions(plans.data)}
            extra={plans.error ? `Gagal memuat paket: ${errorText(plans.error)}` : undefined}
            rules={[{ required: true, type: 'array', min: 1, message: 'Pilih minimal satu paket' }]}
          />
          <FInputNumber
            name="page_count"
            label="Jumlah halaman"
            min={1}
            extra="Kosongkan agar dihitung otomatis dari file PDF."
            style={{ width: 160 }}
          />
        </Block>
        <Block title="File" hint={`Format PDF, maksimal ${MAX_PDF_MB} MB.`}>
          <DropArea
            accept="application/pdf"
            title={file ? file.name : 'Tarik file PDF ke sini atau klik untuk pilih'}
            note={
              file
                ? megabytes(file.size)
                : record
                  ? 'Kosongkan kalau tidak mengganti file.'
                  : 'Wajib diunggah untuk materi baru.'
            }
            onFiles={([f]) => pickFile(f)}
          />
          {record?.file && (
            <p className="file-current">
              <span>
                PDF saat ini: {record.file.name}
                {record.file.size_bytes ? ` (${megabytes(record.file.size_bytes)})` : ''}
              </span>
              <Button variant="outline" size="sm" onClick={openCurrent}>
                Lihat PDF
              </Button>
            </p>
          )}
        </Block>
      </Wrapper>
    </FForm>
  )
}
