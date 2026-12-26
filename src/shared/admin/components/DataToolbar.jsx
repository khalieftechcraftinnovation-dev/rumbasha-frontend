// Pencarian + filter chip untuk halaman daftar admin (nilai disimpan di query string).
// Komponen antd: Input, Dropdown, Button, Tag; tampilannya disamakan dengan Toolbar lama.
import { Button, Dropdown, Input, Tag } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import { cx, Icon, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

const Box = styled.div`
  gap: 8px;
  margin-bottom: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  .toolbar-search {
    margin-right: 8px;
    width: 100%;
    ${up.sm} {
      width: 260px;
    }
  }
  .toolbar-search .ant-input-affix-wrapper {
    height: 40px;
    gap: 8px;
    border-radius: 12px;
    padding-block: 0;
    padding-inline: 12px;
    background-color: transparent;
    box-shadow: none;
  }
  .toolbar-search .ant-input-affix-wrapper:focus-within {
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .toolbar-search .ant-input {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink};
    &::placeholder {
      color: ${({ theme }) => theme.colors.subtle};
    }
  }
  .toolbar-search-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
  }

  && .filter-chip.ant-btn {
    height: 36px;
    gap: 6px;
    border-radius: 18px;
    border-style: dashed;
    padding-inline: 12px;
    font-size: 13px;
    font-weight: 600;
    box-shadow: none;
  }
  && .filter-chip.is-empty.ant-btn {
    border-color: ${({ theme }) => theme.colors.borderStrong};
    background-color: transparent;
    color: ${({ theme }) => theme.colors.ink};
  }
  && .filter-chip.is-set.ant-btn {
    border-color: color-mix(in oklab, ${({ theme }) => theme.colors.primary} 40%, transparent);
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .filter-icon {
    width: 14px;
    height: 14px;
  }
  .filter-chip .filter-value {
    margin: 0;
    border-radius: 6px;
    padding-inline: 6px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.card};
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

/** filters: [{ key, label, options: [{ value, label }], all?: teks opsi kosong, bawaan "Semua" }] */
export default function DataToolbar({ placeholder, filters = [], right, hideSearch = false }) {
  const q = useQuery()
  const [text, setText] = useState(q.get('q'))
  useEffect(() => {
    if (text === q.get('q')) return undefined
    const id = setTimeout(() => q.set({ q: text }), 350)
    return () => clearTimeout(id)
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box>
      {!hideSearch && (
        <div className="toolbar-search">
          <Input
            variant="borderless"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            prefix={<Icon name="search" className="toolbar-search-icon" />}
          />
        </div>
      )}
      {filters.map((f) => {
        const value = q.get(f.key)
        const options = [{ value: '', label: f.all ?? 'Semua' }, ...f.options]
        const label = f.options.find((o) => o.value === value)?.label
        return (
          <Dropdown
            key={f.key}
            trigger={['click']}
            menu={{
              // key pakai indeks karena antd tidak menerima key kosong (opsi "Semua")
              items: options.map((o, i) => ({ key: String(i), label: o.label })),
              selectable: true,
              selectedKeys: [String(options.findIndex((o) => o.value === value))],
              onClick: ({ key }) => q.set({ [f.key]: options[key].value }),
              style: { maxHeight: 280, overflowY: 'auto' }
            }}
          >
            <Button
              type="dashed"
              className={cx('filter-chip', value ? 'is-set' : 'is-empty')}
              icon={<Icon name="list-filter" className="filter-icon" />}
            >
              {f.label}
              {label && (
                <Tag bordered={false} className="filter-value">
                  {label}
                </Tag>
              )}
            </Button>
          </Dropdown>
        )
      })}
      <div className="toolbar-right">{right}</div>
    </Box>
  )
}
