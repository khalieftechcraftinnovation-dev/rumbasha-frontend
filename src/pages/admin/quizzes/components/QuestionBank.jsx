import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { Button, Card, Checkbox, Icon, MenuSelect } from '@/shared/ui'

const Wrapper = styled(Card)`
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
    position: relative;
  }
  .bank-search-icon {
    width: 16px;
    height: 16px;
    left: 12px;
    top: 50%;
    position: absolute;
    color: ${({ theme }) => theme.colors.subtle};
    translate: 0 calc(50% * -1);
  }
  .bank-input {
    border-radius: 12px;
    padding-left: 36px;
    padding-right: 12px;
    height: 40px;
    width: 100%;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.surface};
    outline-style: none;
  }
  .bank-filters {
    gap: 8px;
    margin-top: 8px;
    display: flex;
  }
  .bank-bab,
  .bank-level {
    border-radius: 12px;
    padding-inline: 10px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    border-width: 1px;
    border-style: dashed;
    border-color: #c9cbe0;
    font-weight: 600;
    white-space: nowrap;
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
        <Icon name="search" className="bank-search-icon" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari soal…"
          className="bank-input"
        />
      </div>
      <div className="bank-filters">
        <MenuSelect
          value={bab}
          options={[
            { value: '', label: 'Semua bab' },
            ...babs.map((b) => ({ value: b, label: b }))
          ]}
          onChange={setBab}
          aria-label="Bab"
          className="bank-bab"
        >
          <span className="bank-value">{bab || 'Semua bab'}</span>
          <Icon name="chevron-down" className="bank-caret" />
        </MenuSelect>
        <MenuSelect
          value={level}
          options={[
            { value: '', label: 'Semua level' },
            ...['Mudah', 'Sedang', 'Sulit'].map((l) => ({ value: l, label: l }))
          ]}
          onChange={setLevel}
          aria-label="Level"
          className="bank-level"
        >
          {level || 'Semua level'}
          <Icon name="chevron-down" className="bank-caret" />
        </MenuSelect>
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
