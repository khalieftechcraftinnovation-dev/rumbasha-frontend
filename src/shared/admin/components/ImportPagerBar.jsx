// Bar paginasi preview import (user, soal): `< [3] / 10 >`, status pemeriksaan, dan aksi unggah.
// Menempel (sticky) di bawah topbar admin saat form di-scroll.
import { useState } from 'react'
import styled from 'styled-components'

import { Button, Icon } from '@/shared/ui'
import { up } from '@/styles/theme'

const Bar = styled.div`
  gap: 12px 16px;
  margin-bottom: 16px;
  padding: 10px 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  position: sticky;
  /* Di bawah topbar admin (76px; di layar kecil ditambah menu mobile) */
  top: 128px;
  z-index: 15;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.colors.lineStrong};
  background-color: ${({ theme }) => theme.colors.card};
  box-shadow: 0 10px 28px 0 #0e116824;
  ${up.lg} {
    top: 88px;
  }

  .bar-pager {
    gap: 6px;
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.colors.subtle};
    font-size: 14px;
    white-space: nowrap;
  }
  .bar-arrow {
    width: 36px;
    height: 36px;
    border: 0;
    display: grid;
    cursor: pointer;
    place-items: center;
    border-radius: 9999px;
    background: transparent;
    color: ${({ theme }) => theme.colors.ink};
    &:disabled {
      opacity: 0.3;
      cursor: default;
    }
    &:not(:disabled):hover {
      background-color: ${({ theme }) => theme.colors.surface};
    }
  }
  .bar-arrow-icon {
    width: 16px;
    height: 16px;
  }
  .bar-page {
    width: 64px;
    height: 36px;
    padding: 0;
    font: inherit;
    text-align: center;
    border-radius: 10px;
    border: 1px solid ${({ theme }) => theme.colors.lineStrong};
    color: ${({ theme }) => theme.colors.ink};
    -moz-appearance: textfield;
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      margin: 0;
      -webkit-appearance: none;
    }
  }
  .bar-who {
    gap: 10px;
    min-width: 0;
    flex: 1 1 220px;
    display: flex;
    align-items: center;
  }
  .bar-name {
    overflow: hidden;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bar-chip {
    height: 28px;
    border: 0;
    padding-inline: 12px;
    display: flex;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    align-items: center;
    white-space: nowrap;
    border-radius: 14px;
  }
  .bar-chip.is-problem {
    cursor: pointer;
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .bar-chip.is-ready {
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .bar-actions {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
`

/** Kolom nomor: boleh dikosongkan saat mengetik; nilai yang valid langsung pindah halaman. */
function PageInput({ at, total, noun, onPage }) {
  const [draft, setDraft] = useState(null) // null = tampilkan halaman sekarang
  return (
    <input
      type="number"
      className="bar-page"
      aria-label={`Nomor ${noun}`}
      min={1}
      max={total}
      value={draft ?? at + 1}
      onChange={(e) => {
        setDraft(e.target.value)
        const n = parseInt(e.target.value, 10)
        if (n >= 1 && n <= total) onPage(n - 1)
      }}
      onBlur={() => setDraft(null)}
    />
  )
}

export default function ImportPagerBar({
  at,
  total,
  noun,
  name,
  problemCount,
  saving,
  onPage,
  onJump,
  onCancel,
  onRemove,
  onSave
}) {
  return (
    <Bar>
      <div className="bar-pager">
        <button
          type="button"
          className="bar-arrow"
          aria-label={`Sebelumnya`}
          disabled={at === 0}
          onClick={() => onPage(at - 1)}
        >
          <Icon name="chevron-left" className="bar-arrow-icon" />
        </button>
        <PageInput at={at} total={total} noun={noun} onPage={onPage} />
        <span>/ {total}</span>
        <button
          type="button"
          className="bar-arrow"
          aria-label={`Berikutnya`}
          disabled={at === total - 1}
          onClick={() => onPage(at + 1)}
        >
          <Icon name="chevron-right" className="bar-arrow-icon" />
        </button>
      </div>

      <div className="bar-who">
        <span className="bar-name">{name || `Tanpa nama`}</span>
        {problemCount > 0 ? (
          <button type="button" className="bar-chip is-problem" onClick={onJump}>
            {problemCount} perlu diperbaiki →
          </button>
        ) : (
          <span className="bar-chip is-ready">Semua siap</span>
        )}
      </div>

      <div className="bar-actions">
        <Button variant="ghost" onClick={onCancel} disabled={saving}>
          Batal
        </Button>
        <Button variant="outline" onClick={onRemove} disabled={saving}>
          Hapus {noun} ini
        </Button>
        <Button onClick={onSave} disabled={saving}>
          {saving ? 'Mengunggah…' : `Upload ${total} ${noun}`}
        </Button>
      </div>
    </Bar>
  )
}
