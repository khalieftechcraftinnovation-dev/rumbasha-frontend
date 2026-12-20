import { App, Button as AntButton } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import { quizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Icon } from '@/shared/ui'

const CodeButton = styled(AntButton)`
  &.ant-btn {
    height: auto;
    padding: 0;
  }
  gap: 6px;
  display: inline-flex;
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.ink};
  letter-spacing: 0.05em;
  &.ant-btn:not(:disabled):hover {
    background-color: transparent;
    color: ${({ theme }) => theme.colors.ink};
  }
  .copy-icon {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .copied {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 400;
    color: ${({ theme }) => theme.colors.success};
  }
`

const ShowButton = styled(AntButton)`
  &.ant-btn {
    height: auto;
    padding: 0;
  }
  gap: 6px;
  display: inline-flex;
  font-size: 13px;
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.ink};
  &.ant-btn:not(:disabled):hover {
    background-color: transparent;
    color: ${({ theme }) => theme.colors.primary};
  }
  .show-icon {
    width: 14px;
    height: 14px;
  }
`

// Kode dibuat backend saat quiz disimpan dan tidak bisa diubah. Daftar belum tentu memuatnya,
// jadi kalau belum ada, diambil dari GET /quizzes/{id}/access-code saat diminta.
export default function CodeCell({ quiz }) {
  const { message } = App.useApp()
  const [code, setCode] = useState(quiz.access_code ?? null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const reveal = async () => {
    setLoading(true)
    try {
      const data = await quizService.accessCode(quiz.id)
      setCode(data?.access_code ?? null)
    } catch (error) {
      message.error(errorText(error))
    } finally {
      setLoading(false)
    }
  }

  if (!code)
    return (
      <ShowButton type="text" loading={loading} onClick={reveal}>
        <Icon name="key-round" className="show-icon" /> Lihat kode
      </ShowButton>
    )
  return (
    <CodeButton
      type="text"
      title="Salin kode"
      onClick={() => {
        navigator.clipboard?.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 1200)
      }}
    >
      {code} <Icon name="copy" className="copy-icon" />{' '}
      {copied && <span className="copied">disalin</span>}
    </CodeButton>
  )
}
