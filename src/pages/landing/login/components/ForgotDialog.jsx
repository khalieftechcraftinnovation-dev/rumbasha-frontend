import { useState } from 'react'
import styled from 'styled-components'

import { Button, Field, Input } from '@/components/app-ui'
import { LOGIN_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'
import { authService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Dialog } from '@/shared/ui'

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Done = styled.p`
  margin-bottom: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.successInk};
`

// Dipasang hanya saat dialog terbuka, jadi isian selalu segar.
function Body({ initialIdentifier, onClose }) {
  const { l } = useLocalized()
  const [identifier, setIdentifier] = useState(initialIdentifier.toLowerCase())
  const [contact, setContact] = useState('')
  const [note, setNote] = useState('')
  const [state, setState] = useState({})

  const submit = async (e) => {
    e.preventDefault()
    setState({ sending: true })
    try {
      await authService.forgotPassword({
        identifier: identifier.trim(),
        contact: contact.trim() || undefined,
        note: note.trim() || undefined
      })
      setState({ ok: true })
    } catch (error) {
      setState({ error: errorText(error) })
    }
  }

  if (state.ok)
    return (
      <>
        <Done role="status">{l(LOGIN_UI.forgotSent)}</Done>
        <Button type="button" block onClick={onClose}>
          {l(LOGIN_UI.forgotClose)}
        </Button>
      </>
    )

  return (
    <Form onSubmit={submit}>
      <Field label={l(LOGIN_UI.forgotIdentifier)} htmlFor="forgot-identifier">
        <Input
          id="forgot-identifier"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={255}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value.toLowerCase())}
          required
        />
      </Field>
      <Field label={l(LOGIN_UI.forgotContact)} htmlFor="forgot-contact">
        <Input
          id="forgot-contact"
          type="tel"
          maxLength={100}
          placeholder="08xx xxxx xxxx"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </Field>
      <Field label={l(LOGIN_UI.forgotNote)} htmlFor="forgot-note" error={state.error}>
        <Input
          id="forgot-note"
          maxLength={500}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </Field>
      <Button type="submit" block disabled={state.sending}>
        {state.sending ? l(LOGIN_UI.forgotSending) : l(LOGIN_UI.forgotSubmit)}
      </Button>
    </Form>
  )
}

export default function ForgotDialog({ open, onClose, identifier }) {
  const { l } = useLocalized()
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="sm"
      title={l(LOGIN_UI.forgot)}
      description={l(LOGIN_UI.forgotDesc)}
    >
      <Body initialIdentifier={identifier} onClose={onClose} />
    </Dialog>
  )
}
