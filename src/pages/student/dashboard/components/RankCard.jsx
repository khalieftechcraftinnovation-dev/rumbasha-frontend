import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useDb } from '@/shared/store'
import { num, STATIC } from '@/shared/student/data'
import { useStudent } from '@/shared/student/profile'
import { Avatar, cx, Icon, Segment } from '@/shared/ui'

const RankRow = styled.li`
  border-radius: 16px;
  gap: 12px;
  padding-inline: 12px;
  padding-block: 10px;
  display: flex;
  align-items: center;
  &.is-mine {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .rank-badge {
    border-radius: 9999px;
    width: 24px;
    height: 24px;
    display: grid;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    place-items: center;
    flex-shrink: 0;
    color: #ffffff;
  }
  .rank-number {
    width: 24px;
    font-size: 13px;
    font-weight: 600;
    flex-shrink: 0;
    text-align: center;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .rank-avatar {
    width: 40px;
    height: 40px;
  }
  .rank-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .rank-name {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rank-delta {
    gap: 4px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    align-items: center;
    color: ${({ theme }) => theme.colors.success};
  }
  .rank-delta-icon {
    width: 12px;
    height: 12px;
  }
  .rank-school {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rank-score {
    font-size: 15px;
    font-weight: 600;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.ink};
    text-align: right;
  }
  .rank-unit {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }

  .rank-badge.is-rank-1 {
    background-color: #f5b301;
  }
  .rank-badge.is-rank-2 {
    background-color: #a3a6c2;
  }
  .rank-badge.is-rank-3 {
    background-color: #e0874a;
  }
`

const Wrapper = styled.section`
  .rank-head {
    margin-bottom: 12px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }
  .rank-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .rank-all {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
  .rank-tabs {
    margin-bottom: 12px;
  }
  .rank-list {
    gap: 4px;
    display: flex;
    flex-direction: column;
  }
`

export default function RankCard() {
  const [board, setBoard] = useState('daily')
  const boards = useDb('sBoards')
  const user = useStudent()
  const data = boards[board]
  const delta = STATIC.rank[board].delta
  const unit = STATIC.rank[board].unit
  const row = (r, mine) => (
    <RankRow key={r.rank} className={cx(mine && 'is-mine')}>
      {r.rank <= 3 ? (
        <span className={cx('rank-badge', `is-rank-${r.rank}`)}>{r.rank}</span>
      ) : (
        <span className="rank-number">{r.rank}</span>
      )}
      <Avatar
        n={mine ? user.avatar : r.avatar}
        src={mine ? user.photo : undefined}
        className="rank-avatar"
      />
      <div className="rank-body">
        <p className="rank-name">{mine ? 'Kamu' : r.name}</p>
        {mine && delta > 0 ? (
          <p className="rank-delta">
            <Icon name="trending-up" className="rank-delta-icon" />
            Naik {delta} minggu ini
          </p>
        ) : (
          <p className="rank-school">{r.school}</p>
        )}
      </div>
      <p className="rank-score">
        {num(r.score)} <span className="rank-unit">{unit}</span>
      </p>
    </RankRow>
  )
  return (
    <Wrapper>
      <div className="rank-head">
        <h2 className="rank-title">Peringkat kamu</h2>
        <Link to={`/student/leaderboard?papan=${board}`} className="rank-all">
          Lihat semua
        </Link>
      </div>
      <Segment
        className="rank-tabs"
        size="lg"
        value={board}
        onChange={setBoard}
        items={[
          { key: 'daily', label: 'Daily Quiz' },
          { key: 'ujikom', label: 'Uji Kom' },
          { key: 'tryout', label: 'Tryout' }
        ]}
      />
      <ul className="rank-list">
        {data.rows.slice(0, 3).map((r) => row(r, r.rank === data.me.rank))}
        {data.me.rank > 3 &&
          row(
            { rank: data.me.rank, score: data.me.score, avatar: user.avatar, name: user.name },
            true
          )}
      </ul>
    </Wrapper>
  )
}
