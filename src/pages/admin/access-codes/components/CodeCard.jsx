import { Button as AntButton } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import { KIND } from '@/shared/admin/constants'
import { randomCode, setCode } from '@/shared/admin/quizCode'
import { Button, cx, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'

const Wrapper = styled.div`
  padding: 20px;
  border-radius: 20px;
  display: flex;
  border-width: 1px;
  flex-direction: column;
  &.is-live {
    border-color: color-mix(in oklab, ${({ theme }) => theme.colors.primary} 40%, transparent);
    background-color: color-mix(
      in oklab,
      ${({ theme }) => theme.colors.primarySoft} 50%,
      transparent
    );
  }
  &.is-idle {
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: #ffffff;
  }
  .code-head {
    gap: 8px;
    display: flex;
    align-items: center;
  }
  .code-kind {
    border-radius: 9999px;
    padding-inline: 10px;
    padding-block: 2px;
    font-size: 11px;
    background-color: #ffffff;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.appBorder};
  }
  .code-subject {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .code-live {
    border-radius: 9999px;
    gap: 6px;
    padding-inline: 10px;
    padding-block: 2px;
    margin-left: auto;
    display: inline-flex;
    font-size: 11px;
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .code-pulse {
    border-radius: 9999px;
    width: 6px;
    height: 6px;
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    background-color: ${({ theme }) => theme.colors.success};
  }
  .code-name {
    margin-top: 8px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.375;
  }
  .code-when {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .code-value.ant-btn {
    border-radius: 16px;
    padding-block: 16px;
    margin-top: 16px;
    width: 100%;
    height: auto;
    display: block;
    font-size: 34px;
    line-height: 1.5;
    background-color: #ffffff;
    font-weight: 700;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    text-align: center;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: 0.3em;
    ${transition};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.appBorder};
  }
  .code-value.ant-btn:not(:disabled):hover {
    background-color: #ffffff;
    color: ${({ theme }) => theme.colors.ink};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.primary};
  }
  .code-empty {
    border-radius: 16px;
    padding-block: 24px;
    margin-top: 16px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-width: 1px;
    border-style: dashed;
    border-color: ${({ theme }) => theme.colors.appBorder};
    place-items: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .code-actions {
    gap: 8px;
    margin-top: 16px;
    display: flex;
    flex-wrap: wrap;
  }
  .code-wa.ant-btn {
    border-radius: 18px;
    gap: 6px;
    padding-inline: 14px;
    height: 36px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: #13a65a;
    font-weight: 600;
    align-items: center;
    color: #ffffff;
  }
  .code-wa.ant-btn:not(:disabled):hover,
  .code-wa.ant-btn:not(:disabled):active {
    background-color: #13a65a;
    color: #ffffff;
  }
  .code-wa-icon {
    width: 16px;
    height: 16px;
  }
`

const when = (d) => {
  if (!d.startsAt) return 'Belum dijadwalkan'
  const start = new Date(d.startsAt)
  const time = (t) =>
    new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  return `${start.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })} pukul ${time(start)}–${time(d.endsAt)}`
}

export default function CodeCard({ quiz, live, ended }) {
  const [copied, setCopied] = useState(false)
  const d = quiz.detail
  const code = d.accessCode
  const copy = () => {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }
  const wa = `https://wa.me/?text=${encodeURIComponent(`Kode akses ${KIND[d.kind]} "${quiz.name}": ${code}\nBuka menu Uji Kom & Tryout di Rumbasha lalu masukkan kode ini.`)}`
  return (
    <Wrapper className={cx(live ? 'is-live' : 'is-idle')}>
      <div className="code-head">
        <span className="code-kind">{KIND[d.kind]}</span>
        <span className="code-subject">{d.subject}</span>
        {live && (
          <span className="code-live">
            <span className="code-pulse" /> Berjalan
          </span>
        )}
      </div>
      <p className="code-name">{quiz.name}</p>
      <p className="code-when">{when(d)}</p>
      {code ? (
        <AntButton type="text" onClick={copy} title="Salin kode" className="code-value">
          {code}
        </AntButton>
      ) : (
        <div className="code-empty">Belum ada kode</div>
      )}
      <div className="code-actions">
        {code ? (
          <>
            <Button size="sm" onClick={copy}>
              <Icon name={copied ? 'check' : 'copy'} /> {copied ? 'Disalin' : 'Salin'}
            </Button>
            <AntButton
              type="text"
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="code-wa"
              icon={<Icon name="message-circle" className="code-wa-icon" />}
            >
              WhatsApp
            </AntButton>
            {!ended && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setCode(quiz, randomCode())}
                aria-label="Ganti kode"
              >
                <Icon name="refresh-cw" /> Ganti
              </Button>
            )}
          </>
        ) : (
          !ended && (
            <Button size="sm" onClick={() => setCode(quiz, randomCode())}>
              <Icon name="key-round" /> Buat kode
            </Button>
          )
        )}
      </div>
    </Wrapper>
  )
}
