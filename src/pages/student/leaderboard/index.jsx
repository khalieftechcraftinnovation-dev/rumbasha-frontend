import dayjs from 'dayjs'
import styled from 'styled-components'

import { Bone } from '@/components/common/Skeleton'
import useFetch from '@/hooks/useFetch'
import { leaderboardService, studentQuizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { num } from '@/shared/student/data'
import { useStudent } from '@/shared/student/profile'
import { MyStats, StudentPage } from '@/shared/student/ui'
import { Avatar, Button, cx, Empty, Icon, Rumbi, Segment, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

import { monthOptions, PER_PAGE, podiumOf, tierOf, TIERS, toMe, toRows } from './board'
import BoardSkeleton from './components/BoardSkeleton'
import Filter from './components/Filter'
import PodiumColumn from './components/PodiumColumn'
import Row from './components/Row'

const Wrapper = styled.div`
  .board-head {
    gap: 12px;
    margin-top: calc(4px * -1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    ${up.lg} {
      margin-top: calc(12px * -1);
    }
  }
  .board-intro {
    min-width: 0;
  }
  .board-title {
    display: none;
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
    ${up.lg} {
      display: block;
    }
  }
  .board-place {
    font-size: 34px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
    ${up.lg} {
      margin-top: 4px;
    }
  }
  .board-total {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .board-tier {
    border-radius: 9999px;
    gap: 6px;
    padding-inline: 12px;
    padding-block: 4px;
    margin-top: 4px;
    display: inline-flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.accentSoft};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .board-tier-icon {
    width: 14px;
    height: 14px;
  }
  .board-rumbi {
    height: 72px;
    flex-shrink: 0;
  }
  .board-note {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    margin-top: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .board-tabs {
    margin-top: 16px;
  }
  .board-filters {
    column-gap: 24px;
    row-gap: 4px;
    margin-top: 16px;
    display: flex;
    flex-wrap: wrap;
  }
  .board-hint {
    margin-top: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .board-podium {
    gap: 8px;
    margin-top: 40px;
    display: flex;
    align-items: flex-end;
    ${up.sm} {
      gap: 12px;
    }
  }
  .board-tiers {
    margin-top: 20px;
    & > :not(:last-child) {
      margin-bottom: 16px;
    }
  }
  .tier.is-mine {
    padding: 8px;
    border-radius: 20px;
    background-color: ${({ theme }) => theme.colors.accentSoft};
    box-shadow: 0 0 0 2px
      color-mix(in oklab, ${({ theme }) => theme.colors.accent} 40%, transparent);
  }
  .tier-head {
    gap: 8px;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }
  .tier-head.is-mine {
    padding-inline: 6px;
    padding-top: 4px;
  }
  .tier-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.subtle};
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .tier-sep {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.faint};
  }
  .tier-name {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .tier-badge {
    border-radius: 9999px;
    padding-inline: 8px;
    padding-block: 2px;
    margin-left: auto;
    font-size: 11px;
    background-color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
    color: #ffffff;
  }
  .tier-list {
    & > :not(:last-child) {
      margin-bottom: 8px;
    }
  }
  .me-bar {
    border-radius: 16px;
    gap: 12px;
    padding-inline: 12px;
    padding-block: 12px;
    margin-top: 16px;
    bottom: 80px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.primaryFill};
    align-items: center;
    position: sticky;
    color: #ffffff;
    z-index: 10;
    box-shadow: 0 8px 24px rgba(63, 65, 151, 0.35);
    ${up.lg} {
      bottom: 16px;
    }
  }
  .me-place {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    font-size: 13px;
    background-color: #ffffff;
    font-weight: 700;
    place-items: center;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.primaryFill};
  }
  .me-avatar {
    width: 40px;
    height: 40px;
    box-shadow: 0 0 0 2px color-mix(in oklab, #ffffff 60%, transparent);
  }
  .me-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .me-name {
    font-size: 15px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .me-delta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: color-mix(in oklab, #ffffff 75%, transparent);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .me-score {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .me-points {
    text-align: right;
  }
  .me-nilai {
    font-size: 11px;
    color: color-mix(in oklab, #ffffff 65%, transparent);
  }
  .me-unit {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 400;
    color: color-mix(in oklab, #ffffff 75%, transparent);
  }
`

const Help = styled.span`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.subtle};
  .help-icon {
    width: 20px;
    height: 20px;
  }
`

export default function Leaderboard() {
  const q = useQuery()
  const user = useStudent()
  const wanted = q.get('papan')
  const board = ['ujikom', 'tryout'].includes(wanted) ? wanted : 'daily'
  const daily = board === 'daily'
  const month = q.get('periode') || undefined
  const sameGrade = q.get('kelas') === 'saya'

  // Uji Kom & Tryout: satu papan per quiz. Pilihan diambil dari quiz yang sudah dikerjakan.
  const done = useFetch(
    () =>
      daily
        ? Promise.resolve(null)
        : studentQuizService.history({
            type: board === 'ujikom' ? 'uji_kom' : 'tryout',
            per_page: PER_PAGE
          }),
    [board]
  )
  const quizOptions = (done.data?.data ?? []).map((r) => [
    r.quiz_id ?? r.id,
    `${r.name}${r.start_at ? ` · ${dayjs(String(r.start_at).slice(0, 10)).format('D MMM YYYY')}` : ''}`
  ])
  const quizId = q.get('quiz') || quizOptions[0]?.[0]

  const ranking = useFetch(() => {
    if (daily)
      return leaderboardService.dailyQuiz({
        month,
        grade_id: sameGrade ? user.gradeId : undefined,
        per_page: PER_PAGE
      })
    return quizId ? leaderboardService.quiz(quizId, { per_page: PER_PAGE }) : Promise.resolve(null)
  }, [board, month, sameGrade, user.gradeId, quizId])
  const payload = ranking.data?.data
  const rows = toRows(payload?.entries, user.id)
  const total = ranking.data?.meta?.total ?? rows.length
  const me = toMe(payload?.me, rows)
  const myTier = tierOf(me.place)
  const podium = podiumOf(rows)
  const quizName = payload?.quiz?.name
  const loading = ranking.loading || done.loading
  const empty = !loading && !ranking.error && rows.length === 0

  return (
    <StudentPage
      title="Peringkat"
      right={
        <Help title="Poin dikumpulkan dari quiz yang sudah dikumpulkan.">
          <Icon name="circle-question-mark" className="help-icon" />
        </Help>
      }
      aside={<MyStats />}
    >
      <Wrapper className="page-content">
        <div className="board-head">
          <div className="board-intro">
            <h1 className="board-title">Peringkat</h1>
            {loading ? (
              <Bone $w="180px" $h="34px" />
            ) : (
              <p className="board-place">
                {me.place ? `#${me.place}` : '–'}{' '}
                <span className="board-total">
                  {total ? `dari ${total} ${daily ? 'siswa' : 'peserta'}` : 'belum ada peserta'}
                </span>
              </p>
            )}
            {!loading && (
              <p className="board-tier">
                <Icon name="trophy" className="board-tier-icon" />
                {myTier
                  ? `Tier kamu: ${myTier.name} · peringkat ${myTier.range}`
                  : me.place
                    ? 'Kamu di podium!'
                    : daily
                      ? 'Kerjakan Daily Quiz untuk masuk peringkat bulan ini.'
                      : 'Belum ada peringkat untuk quiz ini.'}
              </p>
            )}
          </div>
          <Rumbi pose="juara" className="board-rumbi" />
        </div>
        {!daily && quizName && (
          <p className="board-note">
            Peringkat untuk “{quizName}”. Satu quiz satu papan, dihitung dari poin lalu waktu
            tersingkat.
          </p>
        )}
        <Segment
          className="board-tabs"
          flush
          size="lg"
          value={board}
          items={[
            { key: 'daily', label: 'Daily Quiz', to: '/student/leaderboard?papan=daily' },
            { key: 'ujikom', label: 'Uji Kom', to: '/student/leaderboard?papan=ujikom' },
            { key: 'tryout', label: 'Tryout', to: '/student/leaderboard?papan=tryout' }
          ]}
        />
        <div className="board-filters">
          {daily ? (
            <>
              <Filter
                label="Periode"
                value={month ?? ''}
                onChange={(periode) => q.set({ periode })}
                options={monthOptions()}
              />
              <Filter
                label="Kelas"
                value={sameGrade ? 'saya' : ''}
                onChange={(kelas) => q.set({ kelas })}
                options={[
                  ['', 'Semua kelas'],
                  ['saya', `Kelas ${user.grade}`]
                ]}
              />
            </>
          ) : (
            quizOptions.length > 0 && (
              <Filter
                label="Quiz"
                value={quizId}
                onChange={(quiz) => q.set({ quiz })}
                options={quizOptions}
              />
            )
          )}
        </div>
        {ranking.error && (
          <>
            <p role="alert">Gagal memuat peringkat: {errorText(ranking.error)}</p>
            <Button variant="outline" size="sm" onClick={ranking.refetch}>
              Coba lagi
            </Button>
          </>
        )}
        {!daily && !done.loading && !done.error && quizOptions.length === 0 && !q.get('quiz') && (
          <Empty
            title="Belum ada quiz yang kamu kerjakan"
            body="Kerjakan Uji Kom atau Tryout dulu untuk melihat peringkatnya."
          />
        )}

        {loading ? (
          <BoardSkeleton />
        ) : empty && (daily || quizId) ? (
          <Empty title="Belum ada peserta" body="Coba longgarkan filternya." />
        ) : (
          <>
            <div className="board-podium">
              {podium.map((r) => (
                <PodiumColumn key={r.id} row={r} />
              ))}
            </div>
            <div className="board-tiers">
              {TIERS.map((tier) => {
                const list = rows.filter((r) => r.place >= tier.from && r.place <= tier.to)
                if (!list.length) return null
                const mine = tier === myTier
                return (
                  <section key={tier.range} className={cx('tier', mine && 'is-mine')}>
                    <div className={cx('tier-head', mine && 'is-mine')}>
                      <span className="tier-label">Peringkat {tier.range}</span>
                      <span className="tier-sep">·</span>
                      <span className="tier-name">{tier.name}</span>
                      {mine && <span className="tier-badge">Tier kamu</span>}
                    </div>
                    <ul className="tier-list">
                      {list.map((r) => (
                        <Row key={r.id} row={r} />
                      ))}
                    </ul>
                  </section>
                )
              })}
            </div>
          </>
        )}
        <div className="me-bar">
          <span className="me-place">{me.place ?? '–'}</span>
          <Avatar n={user.avatar} src={user.photo} className="me-avatar" />
          <div className="me-body">
            <p className="me-name">Kamu · {user.name}</p>
            <p className="me-delta">
              {loading
                ? 'Memuat…'
                : (myTier?.name ?? (me.place ? 'Podium' : 'Belum ada peringkat'))}
            </p>
          </div>
          <div className="me-points">
            <p className="me-score">
              {num(me.score)} <span className="me-unit">poin</span>
            </p>
            {me.nilai != null && <p className="me-nilai">Nilai {num(me.nilai)}</p>}
          </div>
        </div>
      </Wrapper>
    </StudentPage>
  )
}
