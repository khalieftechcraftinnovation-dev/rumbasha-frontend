import { App } from 'antd'
import { useState } from 'react'

import { FInput, FInputNumber, FSelect, FTextArea, useForm, useWatch } from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { planService, subscriptionService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'

import { PERIOD_OPTIONS, requestId, splitErrors } from '../constants'
import PanelShell from './PanelShell'

const FIELDS = ['plan_id', 'period', 'start_date', 'price_paid', 'notes']

export default function PlanPanel({ targets, onDone, onClose }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [lines, setLines] = useState([])
  const [saving, setSaving] = useState(false)
  const plans = useFetch(() => planService.list({ status: 'active' }), [])
  const planId = useWatch('plan_id', form)
  const plan = (plans.data ?? []).find((p) => p.id === planId)

  const submit = async (v) => {
    setLines([])
    setSaving(true)
    try {
      await subscriptionService.assign({
        plan_id: v.plan_id,
        student_ids: targets.map((t) => t.id),
        period: v.period,
        // Kosong = hari ini, atau sehari setelah paket terakhir siswa berakhir (perpanjangan)
        start_date: v.start_date || null,
        price_paid: v.price_paid ?? null,
        notes: v.notes?.trim() || undefined,
        request_id: requestId()
      })
      message.success(`Paket diberikan ke ${targets.length} siswa.`)
      onDone()
    } catch (e) {
      const { fields, lines: rest } = splitErrors(e.errors, FIELDS, targets)
      form.setFields(fields)
      setLines(rest.length || fields.length ? rest : [e.message])
      setSaving(false)
    }
  }

  return (
    <PanelShell
      form={form}
      initialValues={{ period: 'monthly', start_date: '', notes: '' }}
      onFinish={submit}
      lines={lines}
      saving={saving}
      submitLabel="Beri paket"
      onClose={onClose}
    >
      <FSelect
        name="plan_id"
        label="Paket"
        allowClear={false}
        loading={plans.loading}
        options={(plans.data ?? []).map((p) => ({
          value: p.id,
          label: `${p.name} · ${p.education_level?.name ?? 'Semua jenjang'}`
        }))}
        extra={plans.error ? `Gagal memuat paket: ${errorText(plans.error)}` : undefined}
        rules={[{ required: true, message: 'Pilih paket' }]}
      />
      <FSelect
        name="period"
        label="Periode"
        allowClear={false}
        showSearch={false}
        options={PERIOD_OPTIONS.map((o) => ({
          ...o,
          // Harga kosong = periode itu tidak dijual
          disabled: plan ? plan.prices?.[o.value] == null : false
        }))}
      />
      <FInput
        name="start_date"
        label="Mulai"
        type="date"
        extra="Kosong = hari ini, atau sehari setelah paket siswa yang sekarang berakhir."
      />
      <FInputNumber
        name="price_paid"
        label="Dibayar (Rp)"
        min={0}
        extra="Kosong = harga paket untuk periode itu."
      />
      <FTextArea name="notes" label="Catatan" rows={2} placeholder="Bayar tunai di cabang" />
    </PanelShell>
  )
}
