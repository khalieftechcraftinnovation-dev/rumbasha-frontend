import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import { FForm, FTextArea, useForm, useFormSubmit } from '@/components/form'
import { taskService } from '@/services'
import { errorLines } from '@/shared/admin/apiHelpers'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

const Footer = styled.div`
  gap: 8px;
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
`

const MAX = 5000

function Editor({ onClose, onSaved }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  const submit = async (v) => {
    setError(null)
    setSaving(true)
    try {
      await taskService.create({ text: v.text.trim() })
      message.success('Task ditambahkan.')
      onSaved()
      onClose()
    } catch (e) {
      const field = (e.errors ?? []).find((x) => x.field === 'text')
      if (field) form.setFields([{ name: 'text', errors: [field.message] }])
      else setError(errorLines(e))
      setSaving(false)
    }
  }
  const { run, formProps } = useFormSubmit(form, submit)

  return (
    <FForm form={form} initialValues={{ text: '' }} {...formProps}>
      <FTextArea
        name="text"
        label="Isi task"
        rows={6}
        maxLength={MAX}
        showCount
        placeholder="Contoh: Import 120 akun siswa baru"
        extra="Catatan bebas untuk semua Admin. Tidak terhubung ke fitur tertentu."
        rules={[{ required: true, whitespace: true, message: 'Isi task wajib diisi' }]}
      />
      {error && <ErrorNote>{error}</ErrorNote>}
      <Footer>
        <Button variant="outline" onClick={onClose}>
          Batal
        </Button>
        <Button onClick={run} disabled={saving}>
          {saving ? 'Menyimpan…' : 'Tambah task'}
        </Button>
      </Footer>
    </FForm>
  )
}

export default function TaskDialog({ open, onClose, onSaved }) {
  return (
    <DataModal open={open} onClose={onClose} title="Tambah task">
      {open && <Editor onClose={onClose} onSaved={onSaved} />}
    </DataModal>
  )
}
