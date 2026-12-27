import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import { FForm, FPassword, FTextArea, useForm, useFormSubmit } from '@/components/form'
import { passwordResetService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`

// Dipasang hanya saat dialog terbuka, jadi isian & error selalu segar.
function Body({ target, onClose, onDone }) {
  const { request, action } = target
  const reset = action === 'resolve'
  const { message } = App.useApp()
  const [form] = useForm()
  const [state, setState] = useState({})

  const submit = async ({ password, note }) => {
    setState({ saving: true })
    const payload = { note: note?.trim() || undefined }
    try {
      if (reset) {
        await passwordResetService.resolve(request.id, { ...payload, new_password: password })
      } else {
        await passwordResetService.reject(request.id, payload)
      }
      message.success(
        reset ? 'Kata sandi diganti. Kabari pengguna sandi barunya.' : 'Permintaan ditolak.'
      )
      onDone()
    } catch (error) {
      setState({ error: errorText(error) })
    }
  }
  const { run, formProps } = useFormSubmit(form, submit)

  return (
    <FForm form={form} {...formProps}>
      {reset && (
        <FPassword
          name="password"
          label="Kata sandi baru"
          autoComplete="new-password"
          rules={[
            { required: true, message: 'Wajib diisi' },
            { min: 8, message: 'Minimal 8 karakter' },
            { max: 72, message: 'Maksimal 72 karakter' }
          ]}
        />
      )}
      <FTextArea name="note" label="Catatan (opsional)" maxLength={500} />
      {state.error && <ErrorNote>{state.error}</ErrorNote>}
      <Footer>
        <Button variant="outline" onClick={onClose}>
          Batal
        </Button>
        <Button onClick={run} disabled={state.saving}>
          {state.saving ? 'Menyimpan…' : reset ? 'Reset sandi' : 'Tolak permintaan'}
        </Button>
      </Footer>
    </FForm>
  )
}

/** target: { request, action: 'resolve' | 'reject' } atau null. */
export default function ProcessDialog({ target, onClose, onDone }) {
  const name = target?.request.user?.name ?? 'pengguna'
  const reset = target?.action === 'resolve'
  return (
    <DataModal
      open={Boolean(target)}
      onClose={onClose}
      size="sm"
      title={reset ? `Reset sandi ${name}` : `Tolak permintaan ${name}`}
      description={
        reset
          ? 'Semua sesi login pengguna ini akan dikeluarkan.'
          : 'Kata sandi pengguna tidak berubah.'
      }
    >
      {target && <Body target={target} onClose={onClose} onDone={onDone} />}
    </DataModal>
  )
}
