import styled from 'styled-components'

import { PRICING_UI } from '@/content/pricing'
import useLocalized from '@/hooks/useLocalized'

import { CheckIcon, DashIcon } from './PackageCard'

const Scroll = styled.div`
  overflow-x: auto;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.card};
`

const Table = styled.table`
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  font-size: 14px;
  line-height: ${1.25 / 0.875};

  th {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
  th:first-child {
    width: 38%;
    padding: 24px 32px;
    text-align: left;
  }
  th:not(:first-child) {
    padding: 24px 16px;
    text-align: center;
  }
  th.hl {
    border-top: 3px solid ${({ theme }) => theme.colors.orange};
    background-color: ${({ theme }) => theme.colors.lavender};
  }
  tbody tr {
    border-top: 1px solid ${({ theme }) => theme.colors.line};
  }
  td:first-child {
    padding: 19px 32px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.navy};
  }
  td:not(:first-child) {
    padding: 19px 16px;
    text-align: center;
    color: ${({ theme }) => theme.colors.muted};
  }
  td.hl {
    background-color: ${({ theme }) => theme.colors.lavender};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
`

export default function CompareTable({ tab }) {
  const { l } = useLocalized()
  return (
    <Scroll>
      <Table>
        <thead>
          <tr>
            <th>{l(PRICING_UI.feature)}</th>
            {tab.pakets.map((p, i) => (
              <th key={p.name.id} className={i === 1 ? 'hl' : undefined}>
                {l(p.name)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tab.compare.map((row) => (
            <tr key={row.label.id}>
              <td>{l(row.label)}</td>
              {row.values.map((v, i) => (
                <td key={i} className={i === 1 ? 'hl' : undefined}>
                  {typeof v === 'boolean' ? (
                    <span style={{ display: 'inline-flex' }}>
                      {v ? <CheckIcon /> : <DashIcon />}
                    </span>
                  ) : (
                    l(v)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Scroll>
  )
}
