import styled from 'styled-components'

import { num } from '@/shared/student/data'
import { Avatar, cx } from '@/shared/ui'

const Wrapper = styled.li`
  border-radius: 16px;
  gap: 12px;
  padding-inline: 12px;
  padding-block: 10px;
  display: flex;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border2};
  background-color: ${({ theme }) => theme.colors.card};
  align-items: center;
  .row-place {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.chip2};
    font-weight: 700;
    place-items: center;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.chip2Ink};
  }
  .row-avatar {
    width: 36px;
    height: 36px;
  }
  .row-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .row-name {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .row-school {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .row-score {
    font-size: 17px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.ink};
  }
  .row-points {
    text-align: right;
  }
  .row-nilai {
    font-size: 11px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .move {
    width: 12px;
    flex-shrink: 0;
  }
  .move.is-up {
    fill: ${({ theme }) => theme.colors.success};
  }
  .move.is-down {
    fill: ${({ theme }) => theme.colors.destructive};
    rotate: 180deg;
  }
  .move-none {
    width: 12px;
  }
`

const Row = ({ row }) => (
  <Wrapper>
    <span className="row-place">{row.place}</span>
    <Avatar n={row.avatar} src={row.photo} className="row-avatar" />
    <div className="row-body">
      <p className="row-name">{row.name}</p>
      <p className="row-school">{row.school}</p>
    </div>
    <div className="row-points">
      <p className="row-score">{num(row.score)}</p>
      {row.nilai != null && <p className="row-nilai">Nilai {num(row.nilai)}</p>}
    </div>
    {row.move ? (
      <svg
        viewBox="0 0 10 8"
        aria-label={`${row.move > 0 ? 'naik' : 'turun'} ${Math.abs(row.move)}`}
        className={cx('move', row.move > 0 ? 'is-up' : 'is-down')}
      >
        <path d="M5 0 10 8H0z" />
      </svg>
    ) : (
      <span className="move-none" />
    )}
  </Wrapper>
)

export default Row
