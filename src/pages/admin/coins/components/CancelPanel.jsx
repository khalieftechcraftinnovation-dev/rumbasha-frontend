import { App } from 'antd'
import dayjs from 'dayjs'
import { useState } from 'react'

import { FTextArea, useForm } from '@/components/form'
import { subscriptionService } from '@/services'

import PanelShell from './PanelShell'

/** Hanya untuk satu siswa yang punya paket aktif (subscription_id dari kolom akses). */
export default function CancelPanel({ student, onDone, onClose }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [lines, setLines] = useState([])
  const [saving, setSaving] = useState(false)
  const access = student.access

  const submit = async (v) => {
    setLines([])
    setSaving(true)
    try {
      await subscriptionService.cancel(access.subscription_id, {
        reason: v.reason?.trim() || undefined
      })
      message.success(`Paket ${student.name} dibatalkan.`)
      onDone()
    } catch (e) {
      setLines([e.errors?.[0]?.message ?? e.message])
      setSaving(false)
    }
  }

  return (
    <PanelShell
      form={form}
      initialValues={{ reason: '' }}
      onFinish={submit}
      lines={lines}
      saving={saving}
      submitLabel="Batalkan paket"
      danger
      onClose={onClose}
    >
      <p>
        Paket <strong>{access.plan?.name}</strong>
        {access.end_date && ` (berlaku sampai ${dayjs(access.end_date).format('D MMM YYYY')})`} akan
        dibatalkan. Akses siswa langsung mengikuti. Coin bonus yang sudah masuk tidak ditarik.
      </p>
      <FTextArea name="reason" label="Alasan" rows={2} extra="Opsional, masuk ke catatan paket." />
    </PanelShell>
  )
}
