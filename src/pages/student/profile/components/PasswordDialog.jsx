import { useState } from 'react'
import styled from 'styled-components'

import { FForm, FPassword, useForm } from '@/components/form'
import { changePassword } from '@/shared/student/actions'
import { Button, Dialog } from '@/shared/ui'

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
    onClose()
  }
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
          <p className="done-note">Mode lokal: kata sandi akun demo tidak benar-benar berubah.</p>
          <Button className="done-close" onClick={close}>
            Tutup
          </Button>
        </Done>
      ) : (
        <FForm form={form} onFinish={(v) => setState(changePassword(v))}>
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
          <Button type="submit" size="lg">
            Simpan
          </Button>
        </FForm>
      )}
    </Dialog>
  )
}
