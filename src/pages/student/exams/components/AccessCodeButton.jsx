import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { checkCode, startExam } from '@/shared/student/actions'
import { Button, cx, Dialog, Icon, Rumbi } from '@/shared/ui'
import { transition } from '@/styles/mixins'

const Trigger = styled(Button)`
  margin-top: 16px;
  width: 100%;
`

const Ready = styled.div`
  .ready-head {
    gap: 16px;
    display: flex;
    align-items: flex-start;
  }
  .ready-rumbi {
    height: 80px;
    flex-shrink: 0;
  }
  .ready-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .ready-badge {
    border-radius: 12px;
    gap: 4px;
    padding-inline: 10px;
    padding-block: 2px;
    display: inline-flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .ready-badge-icon {
    width: 12px;
    height: 12px;
  }
  .ready-title {
    margin-top: 6px;
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .ready-sub {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .track {
    border-radius: 9999px;
    margin-top: 12px;
    height: 6px;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .track-fill {
    border-radius: 9999px;
    height: 6px;
    background-color: ${({ theme }) => theme.colors.primary};
    transition-property: width;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 0.15s;
  }
  .facts {
    padding-block: 12px;
    margin-top: 16px;
    display: grid;
    border-block-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    grid-template-columns: repeat(3, minmax(0, 1fr));
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.appBorder};
      border-right-width: 1px;
    }
  }
  .fact-first {
    padding-right: 12px;
  }
  .fact-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .fact-value {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .fact-middle {
    padding-inline: 12px;
  }
  .fact-last {
    padding-left: 12px;
  }
  .ready-note {
    margin-top: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .ready-error {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructive};
  }
  .ready-start {
    margin-top: 20px;
    width: 100%;
  }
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

export default function AccessCodeButton({ quiz }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [chars, setChars] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [ready, setReady] = useState(false)
  const [seconds, setSeconds] = useState(15)
  const refs = useRef([])
  const code = chars.join('')

  const begin = () => {
    const res = startExam(quiz.id, code)
    if (res.error) setError(res.error)
    else navigate(`/student/quiz/${res.id}`)
  }
  const beginRef = useRef(begin)
  beginRef.current = begin

  useEffect(() => {
    if (!ready || error) return undefined
    if (seconds <= 0) {
      beginRef.current()
      return undefined
    }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [ready, seconds, error])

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
  const check = () => {
    const res = checkCode(quiz.id, code)
    if (res.error) setError(res.error)
    else {
      setSeconds(15)
      setReady(true)
    }
  }
  const close = () => {
    setOpen(false)
    setReady(false)
    setError('')
  }

  return (
    <>
      <Trigger size="lg" onClick={() => setOpen(true)}>
        <Icon name="key-round" /> Masukkan kode akses
      </Trigger>
      <Dialog open={open} onClose={close} size="sm">
        {ready ? (
          <Ready className="page-content">
            <div className="ready-head">
              <Rumbi pose="tunjuk" className="ready-rumbi" />
              <div className="ready-body">
                <span className="ready-badge">
                  <Icon name="check" className="ready-badge-icon" /> Kode benar
                </span>
                <p className="ready-title">Quiz mulai dalam {seconds} detik</p>
                <p className="ready-sub">Ketuk mulai kalau mau langsung mulai.</p>
              </div>
            </div>
            <div className="track">
              <div className="track-fill" style={{ width: `${((15 - seconds) / 15) * 100}%` }} />
            </div>
            <div className="facts">
              <div className="fact-first">
                <p className="fact-label">Soal, diacak</p>
                <p className="fact-value">{quiz.count}</p>
              </div>
              <div className="fact-middle">
                <p className="fact-label">Tetap jalan</p>
                <p className="fact-value">{quiz.minutes} menit</p>
              </div>
              <div className="fact-last">
                <p className="fact-label">Tandai dulu</p>
                <p className="fact-value">Ragu?</p>
              </div>
            </div>
            <p className="ready-note">
              Kerjakan sendiri ya. Nilai dan peringkat muncul setelah kamu mengumpulkan.
            </p>
            {error && <p className="ready-error">{error}</p>}
            <Button variant="accent" size="lg" className="ready-start" onClick={begin}>
              Mulai sekarang
            </Button>
          </Ready>
        ) : (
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
                    if (e.key === 'Enter' && code.length === 6) check()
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
              <p className="code-help">6 karakter dari tutor, dibagikan sebelum sesi mulai.</p>
            )}
            <Button size="lg" className="code-check" disabled={code.length < 6} onClick={check}>
              Cek kode
            </Button>
          </CodeForm>
        )}
      </Dialog>
    </>
  )
}
