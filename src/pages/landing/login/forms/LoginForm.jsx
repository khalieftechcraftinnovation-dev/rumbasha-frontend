import styled from 'styled-components'

import { Button, Checkbox, Field, Input } from '@/components/app-ui'
import { WA_URL } from '@/content/common'
import { LOGIN_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'

const FORGOT_URL = `${WA_URL}?text=Halo%20admin%2C%20saya%20lupa%20kata%20sandi%20Rumbasha`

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

  return (
    <Wrapper onSubmit={submit}>
      <input type="hidden" name="next" value={next} />
      <Field label={l(LOGIN_UI.identifier)} htmlFor="email">
        <Input
          id="email"
          name="email"
          autoComplete="username"
          placeholder="nama@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </Field>
      <Field label={l(LOGIN_UI.password)} htmlFor="password" error={error}>
        <Input
          id="password"
          name="password"
          type="password"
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
        <a className="forgot" href={FORGOT_URL} target="_blank" rel="noreferrer">
          {l(LOGIN_UI.forgot)}
        </a>
      </div>
      <Button type="submit" size="lg" block disabled={pending}>
        {pending ? l(LOGIN_UI.checking) : l(LOGIN_UI.submit)}
      </Button>
    </Wrapper>
  )
}
