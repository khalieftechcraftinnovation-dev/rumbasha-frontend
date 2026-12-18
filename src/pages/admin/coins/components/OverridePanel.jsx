import { App } from 'antd'
import { useState } from 'react'

import { FieldGrid, FSelect, useForm } from '@/components/form'
import { subscriptionService } from '@/services'

import { FEATURES, OVERRIDE_OPTIONS, OVERRIDE_VALUE } from '../constants'
import PanelShell from './PanelShell'

export default function OverridePanel({ targets, onDone, onClose }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [lines, setLines] = useState([])
  const [saving, setSaving] = useState(false)

  const submit = async (v) => {
    // Fitur "tidak diubah" tidak dikirim, supaya akses khusus yang sudah ada tidak tertimpa
    const features = Object.fromEntries(
      FEATURES.filter((f) => v[f.value] !== 'keep').map((f) => [
        f.value,
        OVERRIDE_VALUE[v[f.value]]
      ])
    )
    if (!Object.keys(features).length) {
      setLines(['Pilih minimal satu akses yang diubah.'])
      return
    }
    setLines([])
    setSaving(true)
    try {
      await subscriptionService.setAccessOverrides({
        student_ids: targets.map((t) => t.id),
        features
      })
      message.success(`Akses khusus disimpan untuk ${targets.length} siswa.`)
      onDone()
    } catch (e) {
      setLines(e.errors?.length ? e.errors.map((x) => x.message) : [e.message])
      setSaving(false)
    }
  }

  return (
    <PanelShell
      form={form}
      initialValues={Object.fromEntries(FEATURES.map((f) => [f.value, 'keep']))}
      onFinish={submit}
      lines={lines}
      saving={saving}
      submitLabel="Simpan akses"
      onClose={onClose}
    >
      <p>
        Akses khusus menimpa aturan paket: <strong>Buka</strong> walau tidak ada di paket,{' '}
        <strong>Tutup</strong> walau ada di paket, <strong>Ikut paket</strong> untuk menghapus akses
        khusus.
      </p>
      <FieldGrid>
        {FEATURES.map((f) => (
          <FSelect
            key={f.value}
            name={f.value}
            label={f.label}
            allowClear={false}
            showSearch={false}
            options={OVERRIDE_OPTIONS}
          />
        ))}
      </FieldGrid>
    </PanelShell>
  )
}
