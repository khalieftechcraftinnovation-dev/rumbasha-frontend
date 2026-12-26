import { Button as AntButton } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { quizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Button, cx, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'

import { fromWib, KIND_LABEL } from '../../quizzes/constants'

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
    background-color: ${({ theme }) => theme.colors.card};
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
    background-color: ${({ theme }) => theme.colors.card};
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
    background-color: ${({ theme }) => theme.colors.card};
    font-weight: 700;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    text-align: center;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: 0.3em;
    ${transition};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.appBorder};
  }
  .code-value.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.card};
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

const when = (quiz) => {
  const start = fromWib(quiz.start_at)
  const end = fromWib(quiz.end_at)
  if (!start) return 'Belum dijadwalkan'
  const time = (d) => d.format('HH:mm')
  const day = start.toDate().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  })
  return `${day} pukul ${time(start)}${end ? `–${time(end)}` : ''}`
}

// Kode dibuat backend saat quiz disimpan. Bila daftar belum memuatnya, diambil per kartu dari
// GET /quizzes/{id}/access-code. Backend tidak punya endpoint untuk membuat atau mengganti kode.
export default function CodeCard({ quiz, live }) {
  const [copied, setCopied] = useState(false)
  const fetched = useFetch(
    () => (quiz.access_code ? Promise.resolve(null) : quizService.accessCode(quiz.id)),
    [quiz.id, quiz.access_code]
  )
  const code = quiz.access_code ?? fetched.data?.access_code
  const kind = KIND_LABEL[quiz.type] ?? quiz.type
  const copy = () => {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }
  const wa = `https://wa.me/?text=${encodeURIComponent(`Kode akses ${kind} "${quiz.name}": ${code}\nBuka menu Uji Kom & Tryout di Rumbasha lalu masukkan kode ini.`)}`
  return (
    <Wrapper className={cx(live ? 'is-live' : 'is-idle')}>
      <div className="code-head">
        <span className="code-kind">{kind}</span>
        <span className="code-subject">{quiz.placement?.subject?.name}</span>
        {live && (
          <span className="code-live">
            <span className="code-pulse" /> Berjalan
          </span>
        )}
      </div>
      <p className="code-name">{quiz.name}</p>
      <p className="code-when">{when(quiz)}</p>
      {code ? (
        <AntButton type="text" onClick={copy} title="Salin kode" className="code-value">
          {code}
        </AntButton>
      ) : (
        <div className="code-empty">
          {fetched.loading
            ? 'Memuat kode…'
            : fetched.error
              ? `Gagal memuat kode: ${errorText(fetched.error)}`
              : 'Belum ada kode'}
        </div>
      )}
      {code && (
        <div className="code-actions">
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
        </div>
      )}
    </Wrapper>
  )
}
