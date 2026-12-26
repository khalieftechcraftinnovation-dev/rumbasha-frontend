import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { SkeletonBox } from '@/components/common/Skeleton'
import useFetch from '@/hooks/useFetch'
import { toMe, toRows } from '@/pages/student/leaderboard/board'
import RankSkeleton from '@/pages/student/leaderboard/components/RankSkeleton'
import { leaderboardService } from '@/services'
import { num } from '@/shared/student/data'
import { useStudent } from '@/shared/student/profile'
import { Avatar, cx } from '@/shared/ui'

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
  const user = useStudent()
  const ranking = useFetch(() => leaderboardService.dailyQuiz({ per_page: 3 }), [])
  const payload = ranking.data?.data
  const rows = toRows(payload?.entries, user.id)
  const me = toMe(payload?.me, rows)
  const row = (r, mine) => (
    <RankRow key={r.place} className={cx(mine && 'is-mine')}>
      {r.place <= 3 ? (
        <span className={cx('rank-badge', `is-rank-${r.place}`)}>{r.place}</span>
      ) : (
        <span className="rank-number">{r.place}</span>
      )}
      <Avatar
        n={mine ? user.avatar : r.avatar}
        src={mine ? user.photo : r.photo}
        className="rank-avatar"
      />
      <div className="rank-body">
        <p className="rank-name">{mine ? 'Kamu' : r.name}</p>
        {r.school && <p className="rank-school">{r.school}</p>}
      </div>
      <p className="rank-score">
        {num(r.score)} <span className="rank-unit">poin</span>
      </p>
    </RankRow>
  )
  return (
    <Wrapper>
      <div className="rank-head">
        <h2 className="rank-title">Peringkat kamu</h2>
        <Link to="/student/leaderboard" className="rank-all">
          Lihat semua
        </Link>
      </div>
      <p className="rank-school">Daily Quiz bulan ini</p>
      {ranking.loading && !ranking.data && (
        <SkeletonBox label="Memuat peringkat…">
          <RankSkeleton />
        </SkeletonBox>
      )}
      {ranking.error && <p className="rank-school">Peringkat belum bisa dimuat.</p>}
      {!ranking.loading && !ranking.error && !rows.length && (
        <p className="rank-school">Belum ada peserta. Kerjakan Daily Quiz untuk masuk peringkat.</p>
      )}
      <ul className="rank-list">
        {rows.slice(0, 3).map((r) => row(r, r.mine))}
        {me.place > 3 &&
          row({ place: me.place, score: me.score, avatar: user.avatar, name: user.name }, true)}
      </ul>
    </Wrapper>
  )
}
