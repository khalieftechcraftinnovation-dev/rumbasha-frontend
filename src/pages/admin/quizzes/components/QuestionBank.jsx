import { Button as AntButton, Dropdown, Input } from 'antd'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import DataCard from '@/shared/admin/components/DataCard'
import { Button, Checkbox, Icon } from '@/shared/ui'

const Wrapper = styled(DataCard)`
  padding: 20px;
  max-height: 640px;
  display: flex;
  flex-direction: column;
  .bank-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-search {
    margin-top: 12px;
  }
  .bank-search .ant-input-affix-wrapper {
    border-radius: 12px;
    padding-block: 0;
    padding-inline: 12px;
    height: 40px;
    gap: 8px;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: none;
  }
  .bank-search .ant-input {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: transparent;
  }
  .bank-search-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-filters {
    gap: 8px;
    margin-top: 8px;
    display: flex;
  }
  .bank-bab.ant-btn,
  .bank-level.ant-btn {
    border-radius: 12px;
    padding-inline: 10px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    border-style: dashed;
    border-color: #c9cbe0;
    background-color: transparent;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: none;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-bab.ant-btn:not(:disabled):hover,
  .bank-level.ant-btn:not(:disabled):hover {
    border-color: #c9cbe0;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-bab {
    flex: 1 1 0%;
    min-width: 0;
  }
  .bank-value {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bank-caret {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }
  .bank-list {
    margin-top: 8px;
    min-height: 0;
    flex: 1 1 0%;
    overflow-y: auto;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .bank-item {
    gap: 12px;
    padding-block: 10px;
    display: flex;
    cursor: pointer;
    align-items: flex-start;
  }
  .bank-body {
    min-width: 0;
  }
  .bank-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-empty {
    padding-block: 24px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-foot {
    margin-top: 12px;
    padding-top: 12px;
    display: flex;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    align-items: center;
    justify-content: space-between;
  }
  .bank-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

// Pilihan tunggal: tombol putus-putus + menu Dropdown antd (opsi pertama = "semua")
function FilterSelect({ value, options, onChange, label, className, children }) {
  return (
    <Dropdown
      trigger={['click']}
      menu={{
        // key pakai indeks karena antd tidak menerima key kosong (opsi "Semua")
        items: options.map((o, i) => ({ key: String(i), label: o.label })),
        selectable: true,
        selectedKeys: [String(options.findIndex((o) => o.value === value))],
        onClick: ({ key }) => onChange(options[key].value),
        style: { maxHeight: 280, overflowY: 'auto' }
      }}
    >
      <AntButton aria-label={label} className={className}>
        {children}
      </AntButton>
    </Dropdown>
  )
}

export default function QuestionBank({
  available,
  babs,
  search,
  setSearch,
  bab,
  setBab,
  level,
  setLevel,
  checked,
  setChecked,
  picked,
  setPicked
}) {
  return (
    <Wrapper>
      <p className="bank-title">Bank soal</p>
      <p className="bank-sub">Centang untuk menambahkan</p>
      <div className="bank-search">
        <Input
          variant="borderless"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari soal…"
          prefix={<Icon name="search" className="bank-search-icon" />}
        />
      </div>
      <div className="bank-filters">
        <FilterSelect
          value={bab}
          options={[
            { value: '', label: 'Semua bab' },
            ...babs.map((b) => ({ value: b, label: b }))
          ]}
          onChange={setBab}
          label="Bab"
          className="bank-bab"
        >
          <span className="bank-value">{bab || 'Semua bab'}</span>
          <Icon name="chevron-down" className="bank-caret" />
        </FilterSelect>
        <FilterSelect
          value={level}
          options={[
            { value: '', label: 'Semua level' },
            ...['Mudah', 'Sedang', 'Sulit'].map((l) => ({ value: l, label: l }))
          ]}
          onChange={setLevel}
          label="Level"
          className="bank-level"
        >
          {level || 'Semua level'}
          <Icon name="chevron-down" className="bank-caret" />
        </FilterSelect>
      </div>
      <div className="bank-list">
        {available.slice(0, 60).map((b) => (
          <label key={b.id} className="bank-item">
            <Checkbox
              checked={checked.includes(b.id)}
              onChange={(e) =>
                setChecked(
                  e.target.checked ? [...checked, b.id] : checked.filter((v) => v !== b.id)
                )
              }
            />
            <span className="bank-body">
              <span className="bank-text">
                <MathText text={b.prompt} />
              </span>
              <span className="bank-meta">
                Q-{1000 + b.id} · {b.level} · dipakai {b.used}×
              </span>
            </span>
          </label>
        ))}
        {available.length === 0 && <p className="bank-empty">Tidak ada soal yang cocok.</p>}
      </div>
      <div className="bank-foot">
        <span className="bank-count">{checked.length} soal dicentang</span>
        <Button
          size="sm"
          variant="secondary"
          disabled={!checked.length}
          onClick={() => {
            setPicked([...picked, ...checked])
            setChecked([])
          }}
        >
          <Icon name="plus" /> Tambahkan
        </Button>
      </div>
    </Wrapper>
  )
}
