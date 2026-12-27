import { useState } from 'react'
import styled from 'styled-components'

import { Button, Checkbox, Field, Input, PasswordInput } from '@/components/app-ui'
import { LOGIN_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'

import ForgotDialog from '../components/ForgotDialog'

const Wrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .forgot {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
`

export default function LoginForm({ form }) {
  const { l } = useLocalized()
  const [forgot, setForgot] = useState(false)
  const {
    next,
    email,
    setEmail,
    password,
    setPassword,
    remember,
    setRemember,
    error,
    pending,
    submit
  } = form

  // Dialog di luar <form> login, supaya form di dalamnya tidak bersarang
  return (
    <>
      <Wrapper onSubmit={submit}>
        <input type="hidden" name="next" value={next} />
        <Field label={l(LOGIN_UI.identifier)} htmlFor="username">
          <Input
            id="username"
            name="username"
            autoComplete="username"
            placeholder="username"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
            required
          />
        </Field>
        <Field label={l(LOGIN_UI.password)} htmlFor="password" error={error}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!error || undefined}
            required
          />
        </Field>
        <div className="row">
          <Checkbox
            name="remember"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            label={l(LOGIN_UI.remember)}
          />
          <button type="button" className="forgot" onClick={() => setForgot(true)}>
            {l(LOGIN_UI.forgot)}
          </button>
        </div>
        <Button type="submit" size="lg" block disabled={pending}>
          {pending ? l(LOGIN_UI.checking) : l(LOGIN_UI.submit)}
        </Button>
      </Wrapper>
      <ForgotDialog open={forgot} onClose={() => setForgot(false)} identifier={email} />
    </>
  )
}
