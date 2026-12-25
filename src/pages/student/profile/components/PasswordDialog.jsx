import { useState } from 'react'
import styled from 'styled-components'

import { FForm, FPassword, useForm, useFormSubmit } from '@/components/form'
import { authService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Button, Dialog } from '@/shared/ui'
import { storage } from '@/utils/storage'

const Done = styled.div`
  padding-block: 16px;
  text-align: center;
  .done-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .done-note {
    margin-top: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .done-close {
    margin-top: 16px;
  }
`

export default function PasswordDialog({ open, onClose }) {
  const [form] = useForm()
  const [state, setState] = useState({})
  const close = () => {
    setState({})
    form.resetFields()
    onClose()
  }
  const submit = async ({ current, next, confirm }) => {
    if (next !== confirm) {
      setState({ error: 'Ulangan kata sandi tidak sama.' })
      return
    }
    setState({ saving: true })
    try {
      const session = await authService.changePassword({
        current_password: current,
        new_password: next,
        remember_me: storage.isRemembered()
      })
      // Sesi lama dicabut server; simpan pasangan token yang baru supaya tidak keluar sendiri
      if (session?.access_token) storage.setTokens(session)
      setState({ ok: true })
    } catch (e) {
      if (e.errors?.some((x) => x.field === 'current_password')) {
        form.setFields([{ name: 'current', errors: [errorText(e)] }])
        setState({})
      } else {
        setState({ error: errorText(e) })
      }
    }
  }
  const { run, formProps } = useFormSubmit(form, submit)
  return (
    <Dialog
      open={open}
      onClose={close}
      title="Ubah kata sandi"
      description="Minimal 8 karakter. Jangan bagikan ke teman."
      size="sm"
    >
      {state.ok ? (
        <Done>
          <p className="done-title">Kata sandi sudah diganti.</p>
          <Button className="done-close" onClick={close}>
            Tutup
          </Button>
        </Done>
      ) : (
        <FForm form={form} {...formProps}>
          <FPassword
            name="current"
            label="Kata sandi lama"
            autoComplete="current-password"
            rules={[{ required: true, message: 'Wajib diisi' }]}
          />
          <FPassword
            name="next"
            label="Kata sandi baru"
            autoComplete="new-password"
            rules={[
              { required: true, message: 'Wajib diisi' },
              { min: 8, message: 'Minimal 8 karakter' }
            ]}
          />
          <FPassword
            name="confirm"
            label="Ulangi kata sandi baru"
            autoComplete="new-password"
            validateStatus={state.error ? 'error' : undefined}
            help={state.error}
            rules={[
              { required: true, message: 'Wajib diisi' },
              { min: 8, message: 'Minimal 8 karakter' }
            ]}
          />
          <Button onClick={run} size="lg" disabled={state.saving}>
            {state.saving ? 'Menyimpan…' : 'Simpan'}
          </Button>
        </FForm>
      )}
    </Dialog>
  )
}
