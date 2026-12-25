import { App } from 'antd'
import { useState } from 'react'

import { FInput, FSelect, useForm } from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { coinPackageService, coinService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'

import { requestId, splitErrors } from '../constants'
import PanelShell from './PanelShell'

const FIELDS = ['coin_package_id', 'note']
const rupiah = (n) => `Rp${Number(n).toLocaleString('id-ID')}`

export default function TopUpPanel({ targets, onDone, onClose }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [lines, setLines] = useState([])
  const [saving, setSaving] = useState(false)
  const packages = useFetch(() => coinPackageService.list({ status: 'active' }), [])

  const options = (packages.data ?? []).map((p) => ({
    value: p.id,
    label: `${p.name} · ${Number(p.coin_amount).toLocaleString('id-ID')} coin · ${rupiah(p.price)}`
  }))

  const submit = async (v) => {
    setLines([])
    setSaving(true)
    try {
      const res = await coinService.topUp({
        coin_package_id: v.coin_package_id,
        student_ids: targets.map((t) => t.id),
        note: v.note?.trim() || undefined,
        request_id: requestId()
      })
      message.success(
        `${Number(res?.total_coins ?? 0).toLocaleString('id-ID')} coin ditambahkan ke ${targets.length} siswa.`
      )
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
      initialValues={{ note: '' }}
      onSubmit={submit}
      lines={lines}
      saving={saving}
      submitLabel="Top up"
      onClose={onClose}
    >
      <FSelect
        name="coin_package_id"
        label="Paket coin"
        allowClear={false}
        loading={packages.loading}
        options={options}
        extra={
          packages.error
            ? `Gagal memuat paket: ${errorText(packages.error)}`
            : 'Dicatat sebagai pembelian tunai, sebesar harga paket.'
        }
        rules={[{ required: true, message: 'Pilih paket coin' }]}
      />
      <FInput
        name="note"
        label="Catatan"
        placeholder="Bayar tunai di kasir"
        extra="Tampil di riwayat coin siswa."
      />
    </PanelShell>
  )
}
