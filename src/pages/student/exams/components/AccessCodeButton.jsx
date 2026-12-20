import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { errorText } from '@/shared/admin/apiHelpers'
import { openExam } from '@/shared/student/examQuiz'
import { Button, cx, Dialog, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'

const Trigger = styled(Button)`
  margin-top: 16px;
  width: 100%;
`

const CodeForm = styled.div`
  .code-title {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .code-sub {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .code-boxes {
    gap: 8px;
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }
  .code-box {
    border-radius: 12px;
    height: 56px;
    width: 48px;
    font-size: 20px;
    line-height: 1.4;
    border-width: 1px;
    font-weight: 600;
    outline-style: none;
    text-align: center;
    color: ${({ theme }) => theme.colors.ink};
    ${transition};
    text-transform: uppercase;
  }
  .code-box.is-error {
    border-color: ${({ theme }) => theme.colors.destructive};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
  }
  .code-box.is-ok {
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .code-box:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgb(63 65 151/0.14);
  }
  .code-error {
    margin-top: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    text-align: center;
    color: ${({ theme }) => theme.colors.destructive};
  }
  .code-help {
    margin-top: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .code-check {
    margin-top: 20px;
    width: 100%;
  }
`

const ResumeError = styled.p`
  margin-top: 8px;
  font-size: 13px;
  line-height: ${1.25 / 0.8125};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.destructive};
`

// Kode divalidasi backend saat quiz dibuka, dan timer langsung berjalan, jadi tidak ada langkah
// "cek kode" terpisah. resume: quiz sedang dikerjakan, dibuka ulang tanpa kode.
export default function AccessCodeButton({ quiz, resume = false }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [chars, setChars] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const refs = useRef([])
  const code = chars.join('')

  const begin = async (withCode) => {
    setBusy(true)
    setError('')
    try {
      const res = await openExam(quiz.id, withCode, {
        name: quiz.name,
        type: quiz.type,
        minutes: quiz.duration_minutes
      })
      navigate(`/student/quiz/${res.id}`)
    } catch (e) {
      setError(errorText(e))
      setBusy(false)
    }
  }

  const type = (index, value) => {
    const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '')
    const next = [...chars]
    if (clean.length > 1) {
      ;[...clean.slice(0, 6 - index)].forEach((c, i) => (next[index + i] = c))
      setChars(next)
      refs.current[Math.min(5, index + clean.length)]?.focus()
      return
    }
    next[index] = clean
    setChars(next)
    setError('')
    if (clean && index < 5) refs.current[index + 1]?.focus()
  }
  const close = () => {
    setOpen(false)
    setError('')
  }

  if (resume)
    return (
      <>
        <Trigger size="lg" disabled={busy} onClick={() => begin()}>
          <Icon name="circle-play" /> {busy ? 'Membuka…' : 'Lanjutkan mengerjakan'}
        </Trigger>
        {error && <ResumeError role="alert">{error}</ResumeError>}
      </>
    )

  return (
    <>
      <Trigger size="lg" onClick={() => setOpen(true)}>
        <Icon name="key-round" /> Masukkan kode akses
      </Trigger>
      <Dialog open={open} onClose={close} size="sm">
        <CodeForm className="page-content">
          <p className="code-title">Masukkan kode akses</p>
          <p className="code-sub">{quiz.name}</p>
          <div
            className="code-boxes"
            onPaste={(e) => {
              e.preventDefault()
              type(0, e.clipboardData.getData('text'))
            }}
          >
            {chars.map((c, i) => (
              <input
                key={i}
                ref={(el) => {
                  refs.current[i] = el
                }}
                value={c}
                onChange={(e) => type(i, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Backspace' && !c && i > 0) refs.current[i - 1]?.focus()
                  if (e.key === 'Enter' && code.length === 6 && !busy) begin(code)
                }}
                maxLength={6}
                autoCapitalize="characters"
                autoFocus={i === 0}
                aria-label={`Karakter ${i + 1}`}
                className={cx('code-box', error ? 'is-error' : 'is-ok')}
              />
            ))}
          </div>
          {error ? (
            <p className="code-error">{error}</p>
          ) : (
            <p className="code-help">
              6 karakter dari tutor. Waktu {quiz.duration_minutes} menit langsung berjalan begitu
              kode benar.
            </p>
          )}
          <Button
            size="lg"
            className="code-check"
            disabled={code.length < 6 || busy}
            onClick={() => begin(code)}
          >
            {busy ? 'Membuka…' : 'Mulai quiz'}
          </Button>
        </CodeForm>
      </Dialog>
    </>
  )
}
