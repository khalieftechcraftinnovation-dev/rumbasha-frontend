import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { LOGIN_UI } from '@/content/quiz'
import { useAuth } from '@/context/AuthContext'
import useLocalized from '@/hooks/useLocalized'
import { homeFor, safeNext } from '@/routes/home'

/** State dan submit form login. */
export default function useLoginForm() {
  const { l } = useLocalized()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') ?? ''
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState(null)
  const [pending, setPending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setPending(true)
    setError(null)
    try {
      const user = await login({ identifier: email, password, remember })
      navigate(safeNext(next, user) ?? homeFor(user), { replace: true })
    } catch (e) {
      setError(e.message || l(LOGIN_UI.invalid))
    } finally {
      setPending(false)
    }
  }

  return {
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
  }
}
