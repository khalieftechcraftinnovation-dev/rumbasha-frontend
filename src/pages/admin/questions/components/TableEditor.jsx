import styled from 'styled-components'

import { Button, cx, Icon } from '@/shared/ui'

const Wrapper = styled.div`
  gap: 8px;
  display: flex;
  flex-direction: column;
  .table-scroll {
    overflow-x: auto;
  }
  .table-grid {
    border-collapse: collapse;
  }
  .table-cell {
    padding: 2px;
  }
  .table-input {
    border-radius: 8px;
    padding-inline: 8px;
    height: 36px;
    width: 112px;
    font-size: 13px;
    border-width: 1px;
    outline-style: none;
  }
  .table-input.is-head {
    border-color: color-mix(in oklab, ${({ theme }) => theme.colors.primary} 40%, transparent);
    background-color: ${({ theme }) => theme.colors.primarySoft};
    font-weight: 600;
  }
  .table-input.is-body {
    border-color: ${({ theme }) => theme.colors.appBorder};
    background-color: #ffffff;
  }
  .table-input:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
  .table-actions {
    gap: 4px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .table-header-toggle {
    gap: 6px;
    margin-left: 8px;
    display: flex;
    font-size: 13px;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink2};
  }
`

export default function TableEditor({ block, onChange }) {
  const rows = block.rows
  const cols = Math.max(1, ...rows.map((r) => r.length))
  const setCell = (r, c, v) =>
    onChange({
      ...block,
      rows: rows.map((row, i) =>
        i === r ? Array.from({ length: cols }, (_, k) => (k === c ? v : (row[k] ?? ''))) : row
      )
    })
  return (
    <Wrapper>
      <div className="table-scroll">
        <table className="table-grid">
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {Array.from({ length: cols }, (_, c) => (
                  <td key={c} className="table-cell">
                    <input
                      value={row[c] ?? ''}
                      onChange={(e) => setCell(r, c, e.target.value)}
                      aria-label={`Baris ${r + 1} kolom ${c + 1}`}
                      className={cx('table-input', block.header && r === 0 ? 'is-head' : 'is-body')}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-actions">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onChange({ ...block, rows: [...rows, Array(cols).fill('')] })}
        >
          <Icon name="plus" /> Baris
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={rows.length <= 1}
          onClick={() => onChange({ ...block, rows: rows.slice(0, -1) })}
        >
          <Icon name="x" /> Baris
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={cols >= 6}
          onClick={() => onChange({ ...block, rows: rows.map((r) => [...r, '']) })}
        >
          <Icon name="plus" /> Kolom
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={cols <= 1}
          onClick={() => onChange({ ...block, rows: rows.map((r) => r.slice(0, -1)) })}
        >
          <Icon name="x" /> Kolom
        </Button>
        <label className="table-header-toggle">
          <input
            type="checkbox"
            checked={block.header}
            onChange={(e) => onChange({ ...block, header: e.target.checked })}
          />{' '}
          Baris pertama = judul
        </label>
      </div>
    </Wrapper>
  )
}
