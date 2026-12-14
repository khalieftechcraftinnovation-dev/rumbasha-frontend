import { useState } from 'react'
import styled from 'styled-components'

import { hasCode, randomCode, setCode } from '@/shared/admin/quizCode'
import { Button, Dialog, Icon } from '@/shared/ui'
import { hover } from '@/styles/theme'

const Auto = styled.span`
  color: ${({ theme }) => theme.colors.ink2};
`

const CodeButton = styled.button`
  gap: 6px;
  display: inline-flex;
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.ink};
  letter-spacing: 0.05em;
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

const NewCode = styled.button`
  gap: 6px;
  display: inline-flex;
  font-size: 13px;
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.ink};
  ${hover} {
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
  .new-icon {
    width: 14px;
    height: 14px;
  }
`

const DraftRow = styled.div`
  gap: 8px;
  display: flex;
  align-items: center;
  .draft-input {
    border-radius: 12px;
    height: 56px;
    width: 100%;
    font-size: 24px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    flex: 1 1 0%;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-weight: 600;
    outline-style: none;
    text-align: center;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: 0.3em;
    &:focus {
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`

const DraftNote = styled.p`
  margin-top: 8px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const DraftActions = styled.div`
  gap: 8px;
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
`

export default function CodeCell({ quiz }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  if (!hasCode(quiz)) return <Auto>Otomatis</Auto>
  const code = quiz.detail.accessCode
  return (
    <>
      {code ? (
        <CodeButton
          type="button"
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
      ) : (
        <NewCode
          type="button"
          onClick={() => {
            setDraft(randomCode())
            setOpen(true)
          }}
        >
          <Icon name="key-round" className="new-icon" /> Buat kode
        </NewCode>
      )}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        size="sm"
        title="Kode akses"
        description={quiz.name}
      >
        <DraftRow>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value.toUpperCase().slice(0, 6))}
            aria-label="Kode akses"
            className="draft-input"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDraft(randomCode())}
            aria-label="Acak kode"
          >
            <Icon name="refresh-cw" />
          </Button>
        </DraftRow>
        <DraftNote>6 huruf/angka. Bagikan ke siswa sebelum sesi dimulai.</DraftNote>
        <DraftActions>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Tutup
          </Button>
          <Button
            disabled={draft.length !== 6}
            onClick={() => {
              setCode(quiz, draft)
              setOpen(false)
            }}
          >
            Simpan kode
          </Button>
        </DraftActions>
      </Dialog>
    </>
  )
}
