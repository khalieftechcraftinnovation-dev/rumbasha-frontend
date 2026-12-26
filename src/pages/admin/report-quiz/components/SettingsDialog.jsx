// Pengaturan report quiz: ambang "soal sering salah" dan rentang laporan bawaan (berlaku untuk semua tab).
import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { FForm, FieldGrid, FInputNumber, useForm, useFormSubmit } from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { quizReportService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

const Footer = styled.div`
  gap: 8px;
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
`

const FIELDS = [
  {
    name: 'wrong_threshold_percent',
    label: 'Ambang soal sering salah (%)',
    min: 1,
    max: 100,
    extra: 'Soal dihitung sering salah bila salah atau tidak dijawab oleh lebih dari persen ini.'
  },
  {
    name: 'default_range_days',
    label: 'Rentang laporan bawaan (hari)',
    min: 7,
    max: 366,
    extra: 'Dipakai bila tanggal tidak dipilih, berakhir hari ini.'
  }
]

function Editor({ onClose, onSaved }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const settings = useFetch(() => quizReportService.getSettings(), [])

  const submit = async (v) => {
    setError(null)
    setSaving(true)
    try {
      await quizReportService.updateSettings({
        wrong_threshold_percent: v.wrong_threshold_percent,
        default_range_days: v.default_range_days
      })
      message.success('Pengaturan laporan disimpan.')
      onSaved()
      onClose()
    } catch (e) {
      const names = FIELDS.map((f) => f.name)
      const fields = (e.errors ?? [])
        .filter((x) => names.includes(x.field))
        .map((x) => ({ name: x.field, errors: [x.message] }))
      form.setFields(fields)
      setError(fields.length ? null : e.message)
      setSaving(false)
    }
  }

  const { run, formProps } = useFormSubmit(form, submit)

  if (settings.loading) return <PageLoader compact label="Memuat pengaturan…" />
  if (settings.error)
    return (
      <ErrorNote>
        Gagal memuat pengaturan: {errorText(settings.error)}{' '}
        <Button variant="outline" size="sm" onClick={settings.refetch}>
          Coba lagi
        </Button>
      </ErrorNote>
    )
  return (
    <FForm form={form} initialValues={settings.data} {...formProps}>
      <FieldGrid>
        {FIELDS.map((f) => (
          <FInputNumber
            key={f.name}
            name={f.name}
            label={f.label}
            min={f.min}
            max={f.max}
            precision={0}
            extra={f.extra}
            rules={[{ required: true, message: `${f.label} wajib diisi` }]}
          />
        ))}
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

export default function SettingsDialog({ open, onClose, onSaved }) {
  return (
    <DataModal open={open} onClose={onClose} title="Pengaturan laporan">
      {/* Dipasang hanya saat terbuka, jadi nilai selalu dimuat ulang dari backend */}
      {open && <Editor onClose={onClose} onSaved={onSaved} />}
    </DataModal>
  )
}
