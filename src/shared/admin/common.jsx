// Kerangka halaman daftar admin: judul, filter, tabel, paginasi, aksi baris.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { Checkbox, ConfirmDelete, cx, Icon, MenuSelect, useQuery } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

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

const ToolbarBox = styled.div`
  gap: 8px;
  margin-bottom: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  .toolbar-search {
    margin-right: 8px;
    width: 100%;
    position: relative;
    ${up.sm} {
      width: 260px;
    }
  }
  .toolbar-search-icon {
    width: 16px;
    height: 16px;
    left: 12px;
    top: 50%;
    position: absolute;
    color: ${({ theme }) => theme.colors.subtle};
    translate: 0 calc(50% * -1);
  }
  .toolbar-input {
    border-radius: 12px;
    padding-left: 36px;
    padding-right: 12px;
    height: 40px;
    width: 100%;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: transparent;
    outline-style: none;
    color: ${({ theme }) => theme.colors.ink};
    &:focus {
      background-color: ${({ theme }) => theme.colors.surface};
    }
    &::placeholder {
      color: ${({ theme }) => theme.colors.subtle};
    }
  }
  .filter-chip {
    border-radius: 18px;
    gap: 6px;
    padding-inline: 12px;
    height: 36px;
    display: inline-flex;
    font-size: 13px;
    border-width: 1px;
    border-style: dashed;
    cursor: pointer;
    font-weight: 600;
    align-items: center;
  }
  .filter-chip.is-set {
    border-color: color-mix(in oklab, ${({ theme }) => theme.colors.primary} 40%, transparent);
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .filter-chip.is-empty {
    border-color: #c9cbe0;
    color: ${({ theme }) => theme.colors.ink};
  }
  .filter-icon {
    width: 14px;
    height: 14px;
  }
  .filter-value {
    border-radius: 6px;
    padding-inline: 6px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: #ffffff;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .toolbar-right {
    gap: 8px;
    margin-left: auto;
    display: flex;
    align-items: center;
  }
`

const HierBox = styled.div`
  border-radius: 16px;
  gap: 4px;
  padding-inline: 8px;
  padding-block: 6px;
  margin-bottom: 12px;
  display: flex;
  background-color: ${({ theme }) => theme.colors.sidebar};
  flex-wrap: wrap;
  align-items: center;
  .hier-label {
    gap: 6px;
    padding-inline: 4px;
    margin-right: 4px;
    display: inline-flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.subtle};
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .hier-label-icon {
    width: 14px;
    height: 14px;
  }
  .hier-step {
    gap: 4px;
    display: flex;
    align-items: center;
  }
  .hier-chip {
    display: inline-flex;
    height: 32px;
    align-items: center;
    gap: 4px;
    border-radius: 12px;
    padding-inline: 10px;
    font-size: 13px;
    font-weight: 600;
  }
  .hier-chip.is-set {
    background-color: #fff;
    color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .hier-chip.is-enabled {
    color: ${({ theme }) => theme.colors.ink};

    ${hover} {
      &:hover {
        background-color: color-mix(in oklab, #fff 70%, transparent);
      }
    }
  }
  .hier-chip.is-off {
    cursor: not-allowed;
    color: ${({ theme }) => theme.colors.faint};
  }
  .hier-sep {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.faint};
  }
`

const TableBox = styled.div`
  border-radius: 20px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border2};
  background-color: #ffffff;
  overflow-x: auto;
  .data-table {
    min-width: 760px;
    width: 100%;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-collapse: collapse;
    text-align: left;
  }
  th {
    white-space: nowrap;
    background-color: ${({ theme }) => theme.colors.sidebar};
    padding: 12px 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  td {
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    padding: 12px 16px;
    vertical-align: middle;
    color: ${({ theme }) => theme.colors.ink};
  }
  th:first-child,
  td:first-child {
    padding-left: 20px;
  }
  th:last-child,
  td:last-child {
    padding-right: 20px;
  }
  .data-table .col-muted {
    color: ${({ theme }) => theme.colors.ink2};
  }
  .data-table .col-strong {
    font-weight: 600;
  }
  .data-table .col-right {
    text-align: right;
  }
  .data-table .col-small {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
  }
  .data-table .col-nowrap {
    white-space: nowrap;
  }
  .data-table .col-check {
    width: 40px;
  }
  .data-table .col-name {
    max-width: 240px;
  }
  .data-table .col-question {
    max-width: 340px;
  }
  .data-table .col-note {
    max-width: 260px;
  }
  .data-table .col-clamp {
    max-width: 260px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .data-table .col-success {
    color: ${({ theme }) => theme.colors.successInk};
  }
  .data-table .col-danger {
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .data-table .col-empty {
    padding-block: 40px;
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .data-row {
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
`

const PagerBox = styled.div`
  gap: 12px;
  margin-top: 16px;
  display: flex;
  font-size: 13px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.subtle};
  .pager-right {
    gap: 16px;
    display: flex;
    align-items: center;
  }
  .pager-page {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .pager-buttons {
    gap: 4px;
    display: flex;
    align-items: center;
  }
  .pager-button {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
    &[aria-disabled='true'] {
      opacity: 0.3;
      pointer-events: none;
    }
  }
  .pager-icon {
    width: 16px;
    height: 16px;
  }
`

const RowActionBox = styled.div`
  gap: 6px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .action-edit {
    display: inline-flex;
    height: 32px;
    align-items: center;
    gap: 6px;
    border-radius: 16px;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    padding-inline: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};

    ${hover} {
      &:hover {
        background-color: #e3e6ff;
      }
    }
  }
  .action-icon {
    width: 14px;
    height: 14px;
  }
  .action-delete {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    place-items: center;
    color: ${({ theme }) => theme.colors.destructive};
    ${hover} {
      &:hover {
        background-color: #fbdcdc;
      }
    }
  }
  .action-delete-icon {
    width: 14px;
    height: 14px;
  }
`

const TagBox = styled.span`
  border-radius: 8px;
  padding-inline: 8px;
  padding-block: 2px;
  display: inline-flex;
  font-size: 12px;
  line-height: ${1 / 0.75};
  background-color: ${({ theme }) => theme.colors.surface};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink2};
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

/** Pencarian + filter chip (nilai disimpan di query string). */
export function Toolbar({ placeholder, filters = [], right }) {
  const q = useQuery()
  const [text, setText] = useState(q.get('q'))
  useEffect(() => {
    if (text === q.get('q')) return undefined
    const id = setTimeout(() => q.set({ q: text }), 350)
    return () => clearTimeout(id)
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ToolbarBox>
      <div className="toolbar-search">
        <Icon name="search" className="toolbar-search-icon" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          className="toolbar-input"
        />
      </div>
      {filters.map((f) => {
        const value = q.get(f.key)
        const label = f.options.find((o) => o.value === value)?.label
        return (
          <MenuSelect
            key={f.key}
            value={value}
            options={[{ value: '', label: 'Semua' }, ...f.options]}
            onChange={(v) => q.set({ [f.key]: v })}
            className={cx('filter-chip', value ? 'is-set' : 'is-empty')}
          >
            <Icon name="list-filter" className="filter-icon" />
            {f.label}
            {label && <span className="filter-value">{label}</span>}
          </MenuSelect>
        )
      })}
      <div className="toolbar-right">{right}</div>
    </ToolbarBox>
  )
}

const LEVELS = [
  { key: 'mapel', label: 'Mapel', all: 'Semua mapel' },
  { key: 'bidang', label: 'Bidang materi', all: 'Semua bidang materi' },
  { key: 'bab', label: 'Bab', all: 'Semua bab' },
  { key: 'subbab', label: 'Subbab', all: 'Semua subbab' }
]

/** Filter berjenjang mapel > bidang > bab > subbab, pilihan diturunkan dari baris data. */
export function HierarchyBar({ rows, depth = 4 }) {
  const q = useQuery()
  const levels = LEVELS.slice(0, depth)
  const read = (r, k) => r[k] ?? r.detail?.[k === 'mapel' ? 'subject' : k] ?? ''
  return (
    <HierBox aria-label="Filter hirarki mapel">
      <span className="hier-label">
        <Icon name="layers" className="hier-label-icon" />
        Hirarki
      </span>
      {levels.map((lv, i) => {
        const value = q.get(lv.key)
        const enabled = i === 0 || Boolean(q.get(levels[i - 1].key))
        const options = enabled
          ? [
              ...new Set(
                rows
                  .filter((r) =>
                    levels
                      .slice(0, i)
                      .every((p) => !q.get(p.key) || read(r, p.key) === q.get(p.key))
                  )
                  .map((r) => read(r, lv.key))
              )
            ].filter(Boolean)
          : []
        return (
          <span key={lv.key} className="hier-step">
            {i > 0 && <Icon name="chevron-right" className="hier-sep" />}
            <MenuSelect
              value={value}
              disabled={!enabled}
              options={[
                { value: '', label: lv.all },
                ...options.map((o) => ({ value: o, label: o }))
              ]}
              onChange={(v) =>
                q.set(Object.fromEntries(levels.slice(i).map((p, k) => [p.key, k === 0 ? v : ''])))
              }
              className={cx('hier-chip', value ? 'is-set' : enabled ? 'is-enabled' : 'is-off')}
            >
              {value || lv.label}
            </MenuSelect>
          </span>
        )
      })}
    </HierBox>
  )
}

/**
 * columns: [{ head, cell(row, index), className, headClassName }]
 * Kelas kolom yang tersedia: col-muted, col-strong, col-right, col-small, col-nowrap, col-check,
 * col-name (maks 240px), col-question (maks 340px), col-clamp (maks 260px, satu baris), col-note (maks 260px).
 * select: { ids:Set, onChange } untuk kolom centang.
 */
export function Table({ columns, rows, select, empty = 'Belum ada data yang cocok.' }) {
  const allOn = select && rows.length > 0 && rows.every((r) => select.ids.has(r.id))
  const toggle = (ids, on) => {
    const next = new Set(select.ids)
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)))
    select.onChange(next)
  }
  return (
    <TableBox>
      <table className="data-table">
        <thead>
          <tr>
            {select && (
              <th className="col-check">
                <Checkbox
                  aria-label="Pilih semua di halaman ini"
                  checked={Boolean(allOn)}
                  onChange={(e) =>
                    toggle(
                      rows.map((r) => r.id),
                      e.target.checked
                    )
                  }
                />
              </th>
            )}
            {columns.map((c, i) => (
              <th key={i} className={c.headClassName}>
                {c.head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, n) => (
            <tr key={r.id ?? n} className="data-row">
              {select && (
                <td>
                  <Checkbox
                    aria-label={`Pilih ${r.name}`}
                    checked={select.ids.has(r.id)}
                    onChange={(e) => toggle([r.id], e.target.checked)}
                  />
                </td>
              )}
              {columns.map((c, i) => (
                <td
                  key={i}
                  className={typeof c.className === 'function' ? c.className(r) : c.className}
                >
                  {c.cell(r, n)}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td className="col-empty" colSpan={columns.length + (select ? 1 : 0)}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </TableBox>
  )
}

/** Potong baris sesuai ?hal= dan kembalikan footer paginasi. */
export function usePaged(rows, size = 10) {
  const q = useQuery()
  const pages = Math.max(1, Math.ceil(rows.length / size))
  const page = Math.min(pages, Math.max(1, Number(q.get('hal')) || 1))
  return { rows: rows.slice((page - 1) * size, page * size), page, pages, size, total: rows.length }
}

export function Pager({ page, pages, size, total, selected = 0 }) {
  const q = useQuery()
  const items = [
    ['chevrons-left', 'Halaman pertama', 1],
    ['chevron-left', 'Halaman sebelumnya', page - 1],
    ['chevron-right', 'Halaman berikutnya', page + 1],
    ['chevrons-right', 'Halaman terakhir', pages]
  ]
  return (
    <PagerBox>
      <span>
        {selected} dari {total} baris dipilih.
      </span>
      <div className="pager-right">
        <span>
          {size} baris per halaman ·{' '}
          <span className="pager-page">
            Halaman {page} dari {pages}
          </span>
        </span>
        <div className="pager-buttons">
          {items.map(([icon, label, target]) => (
            <Link
              key={icon}
              to={q.href({ hal: String(Math.max(1, Math.min(pages, target))) })}
              replace
              preventScrollReset
              aria-label={label}
              aria-disabled={target < 1 || target > pages || target === page}
              className="pager-button"
            >
              <Icon name={icon} className="pager-icon" />
            </Link>
          ))}
        </div>
      </div>
    </PagerBox>
  )
}

export function RowActions({ what, editTo, onEdit, onDelete }) {
  const [confirm, setConfirm] = useState(false)
  return (
    <RowActionBox>
      {editTo ? (
        <Link to={editTo} className="action-edit">
          <Icon name="pencil" className="action-icon" /> Edit
        </Link>
      ) : (
        onEdit && (
          <button type="button" onClick={onEdit} className="action-edit">
            <Icon name="pencil" className="action-icon" /> Edit
          </button>
        )
      )}
      {onDelete && (
        <>
          <button
            type="button"
            onClick={() => setConfirm(true)}
            aria-label={`Hapus ${what}`}
            className="action-delete"
          >
            <Icon name="trash" className="action-delete-icon" />
          </button>
          <ConfirmDelete
            open={confirm}
            onClose={() => setConfirm(false)}
            what={what}
            onConfirm={onDelete}
          />
        </>
      )}
    </RowActionBox>
  )
}

export const Tag = ({ children, className }) => <TagBox className={className}>{children}</TagBox>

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
