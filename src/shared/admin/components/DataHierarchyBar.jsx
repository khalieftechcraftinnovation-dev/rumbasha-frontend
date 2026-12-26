// Filter berjenjang mapel > bidang > bab > subbab (pilihan diturunkan dari baris data).
// Komponen antd: Dropdown + Button; tampilan disamakan dengan HierarchyBar lama di common.
import { Button, Dropdown } from 'antd'
import styled from 'styled-components'

import { cx, Icon, useQuery } from '@/shared/ui'

const LEVELS = [
  { key: 'mapel', label: 'Mapel', all: 'Semua mapel' },
  { key: 'bidang', label: 'Bidang materi', all: 'Semua bidang materi' },
  { key: 'bab', label: 'Bab', all: 'Semua bab' },
  { key: 'subbab', label: 'Subbab', all: 'Semua subbab' }
]

const Box = styled.div`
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
  .hier-chip.ant-btn {
    display: inline-flex;
    height: 32px;
    align-items: center;
    gap: 4px;
    border-radius: 12px;
    padding-inline: 10px;
    font-size: 13px;
    font-weight: 600;
    box-shadow: none;
  }
  .hier-chip.is-set.ant-btn,
  .hier-chip.is-set.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .hier-chip.is-enabled.ant-btn {
    color: ${({ theme }) => theme.colors.ink};
  }
  .hier-chip.is-enabled.ant-btn:not(:disabled):hover {
    background-color: color-mix(in oklab, ${({ theme }) => theme.colors.card} 70%, transparent);
    color: ${({ theme }) => theme.colors.ink};
  }
  .hier-chip.is-off.ant-btn,
  .hier-chip.is-off.ant-btn:disabled {
    cursor: not-allowed;
    background-color: transparent;
    color: ${({ theme }) => theme.colors.faint};
  }
  .hier-sep {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.faint};
  }
`

/**
 * Tampilan chip hirarki. levels (atas ke bawah): [{ key, label, all, options: [{ value, label }], enabled }].
 * key = nama parameter URL; memilih satu level mengosongkan level di bawahnya.
 */
export function HierarchyChips({ levels }) {
  const q = useQuery()
  return (
    <Box aria-label="Filter hirarki mapel">
      <span className="hier-label">
        <Icon name="layers" className="hier-label-icon" />
        Hirarki
      </span>
      {levels.map((lv, i) => {
        const value = q.get(lv.key)
        const items = [{ value: '', label: lv.all }, ...(lv.enabled ? lv.options : [])]
        const selected = items.find((o) => o.value === value)
        return (
          <span key={lv.key} className="hier-step">
            {i > 0 && <Icon name="chevron-right" className="hier-sep" />}
            <Dropdown
              trigger={['click']}
              disabled={!lv.enabled}
              menu={{
                // key pakai indeks karena antd tidak menerima key kosong (opsi "Semua")
                items: items.map((o, k) => ({ key: String(k), label: o.label })),
                selectable: true,
                selectedKeys: [String(Math.max(0, items.indexOf(selected)))],
                onClick: ({ key }) =>
                  q.set(
                    Object.fromEntries(
                      levels.slice(i).map((p, k) => [p.key, k === 0 ? items[key].value : ''])
                    )
                  ),
                style: { maxHeight: 280, overflowY: 'auto' }
              }}
            >
              <Button
                type="text"
                disabled={!lv.enabled}
                className={cx('hier-chip', value ? 'is-set' : lv.enabled ? 'is-enabled' : 'is-off')}
              >
                {value ? (selected?.label ?? lv.label) : lv.label}
              </Button>
            </Dropdown>
          </span>
        )
      })}
    </Box>
  )
}

/** Versi untuk data lokal: pilihan diturunkan dari baris data, nilainya berupa nama. */
export default function DataHierarchyBar({ rows, depth = 4 }) {
  const q = useQuery()
  const read = (r, k) => r[k] ?? r.detail?.[k === 'mapel' ? 'subject' : k] ?? ''
  const levels = LEVELS.slice(0, depth).map((lv, i, all) => {
    const enabled = i === 0 || Boolean(q.get(all[i - 1].key))
    const options = enabled
      ? [
          ...new Set(
            rows
              .filter((r) =>
                all.slice(0, i).every((p) => !q.get(p.key) || read(r, p.key) === q.get(p.key))
              )
              .map((r) => read(r, lv.key))
          )
        ]
          .filter(Boolean)
          .map((o) => ({ value: o, label: o }))
      : []
    return { ...lv, enabled, options }
  })
  return <HierarchyChips levels={levels} />
}
