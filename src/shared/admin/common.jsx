// Kerangka halaman admin: Page, PageHeader, serta helper daftar (usePaged, match, downloadCsv).
// Tabel, toolbar, paginasi, dll. ada di shared/admin/components/Data*.
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { cx, Icon, useQuery } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import { usePageSize } from './pageSize'

const Main = styled.main`
  padding-inline: 16px;
  padding-bottom: 64px;
  padding-top: 24px;
  ${up.sm} {
    padding-inline: 32px;
    padding-top: 32px;
  }
`

const HeaderBox = styled.div`
  gap: 16px;
  margin-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  .page-heading {
    min-width: 0;
  }
  .page-title-row {
    gap: 8px;
    display: flex;
    align-items: center;
  }
  .page-back {
    border-radius: 9999px;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .page-back-icon {
    width: 20px;
    height: 20px;
  }
  .page-title {
    font-size: 24px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
  }
  .page-desc {
    max-width: 520px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .page-desc.has-title {
    margin-top: 4px;
  }
  .page-actions {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
`

export const Page = ({ children }) => <Main>{children}</Main>

export function PageHeader({ title, desc, back, children }) {
  return (
    <HeaderBox>
      <div className="page-heading">
        {title && (
          <div className="page-title-row">
            {back && (
              <Link to={back} aria-label="Kembali" className="page-back">
                <Icon name="arrow-left" className="page-back-icon" />
              </Link>
            )}
            <h1 className="page-title">{title}</h1>
          </div>
        )}
        {desc && <p className={cx('page-desc', title && 'has-title')}>{desc}</p>}
      </div>
      {children && <div className="page-actions">{children}</div>}
    </HeaderBox>
  )
}

/** Potong baris sesuai ?hal= dan ?baris= lalu kembalikan footer paginasi. */
export function usePaged(rows, fallbackSize = 10) {
  const q = useQuery()
  const size = usePageSize(fallbackSize)
  const pages = Math.max(1, Math.ceil(rows.length / size))
  const page = Math.min(pages, Math.max(1, Number(q.get('hal')) || 1))
  return { rows: rows.slice((page - 1) * size, page * size), page, pages, size, total: rows.length }
}

export const match = (text, query) =>
  !query || String(text).toLowerCase().includes(query.toLowerCase())

/** Unduh CSV (pengganti endpoint export di server). */
export function downloadCsv(name, head, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const csv = [head, ...rows].map((r) => r.map(esc).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}
