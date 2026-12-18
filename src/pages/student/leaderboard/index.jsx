import styled from 'styled-components'

import { MAPEL } from '@/shared/curriculum'
import { useDb } from '@/shared/store'
import { num, STATIC } from '@/shared/student/data'
import { useStudent } from '@/shared/student/profile'
import { MyStats, StudentPage } from '@/shared/student/ui'
import { Avatar, cx, Empty, Icon, Rumbi, Segment, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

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
    background-color: ${({ theme }) => theme.colors.primary};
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
    color: ${({ theme }) => theme.colors.primary};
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

const TIERS = [
  { from: 4, to: 6, range: '4–6', name: 'Nyaris podium' },
  { from: 7, to: 9, range: '7–9', name: 'Papan atas' },
  { from: 10, to: Infinity, range: '10+', name: 'Terus mendaki' }
]

export default function Leaderboard() {
  const q = useQuery()
  const boards = useDb('sBoards')
  const user = useStudent()
  const students = useDb('users')
  const quizzes = useDb('quizzes')
  const quiz = quizzes.find((z) => String(z.id) === q.get('quiz'))
  const wanted = quiz?.detail?.kind ?? q.get('papan')
  const board = ['ujikom', 'tryout'].includes(wanted) ? wanted : 'daily'
  const data = boards[board]
  const info = STATIC.rank[board]
  const filters = {
    periode: q.get('periode'),
    kelas: q.get('kelas'),
    sekolah: q.get('sekolah'),
    mapel: q.get('mapel')
  }

  const gradeOf = (name) => {
    const s = students.find((u) => u.name === name)
    return String(s?.detail?.grade ?? s?.detail?.kelas ?? '').replace(/\D/g, '')
  }
  const filtered = data.rows.filter(
    (r) =>
      (!filters.kelas || r.rank === data.me.rank || gradeOf(r.name) === String(user.grade)) &&
      (!filters.sekolah || r.school === user.school)
  )
  const narrowed = Boolean(filters.kelas || filters.sekolah)
  // Nomor urut mengikuti hasil filter.
  const rows = filtered.map((r, i) => ({
    ...r,
    place: narrowed ? i + 1 : r.rank,
    mine: r.rank === data.me.rank
  }))
  const me = rows.find((r) => r.mine) ?? {
    place: data.me.rank,
    score: data.me.score,
    name: user.name
  }
  const myTier = TIERS.find((t) => me.place >= t.from && me.place <= t.to)
  const podium = [2, 1, 3].map((n) => rows.find((r) => r.place === n)).filter(Boolean)
  const unit = info.unit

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
            <p className="board-place">
              #{me.place} <span className="board-total">dari 47 siswa</span>
            </p>
            <p className="board-tier">
              <Icon name="trophy" className="board-tier-icon" />
              {myTier ? `Tier kamu: ${myTier.name} · peringkat ${myTier.range}` : 'Kamu di podium!'}
            </p>
          </div>
          <Rumbi pose="juara" className="board-rumbi" />
        </div>
        {quiz && (
          <p className="board-note">
            Peringkat untuk “{quiz.name}” digabung ke papan{' '}
            {board === 'daily' ? 'Daily Quiz' : board === 'ujikom' ? 'Uji Kom' : 'Tryout'}.
          </p>
        )}
        <Segment
          className="board-tabs"
          size="lg"
          value={board}
          items={[
            { key: 'daily', label: 'Daily Quiz', to: '/student/leaderboard?papan=daily' },
            { key: 'ujikom', label: 'Uji Kom', to: '/student/leaderboard?papan=ujikom' },
            { key: 'tryout', label: 'Tryout', to: '/student/leaderboard?papan=tryout' }
          ]}
        />
        <div className="board-filters">
          {board !== 'daily' && (
            <Filter
              label="Mapel"
              value={filters.mapel}
              onChange={(mapel) => q.set({ mapel })}
              options={[['', 'Semua mapel'], ...MAPEL.map((m) => [m, m])]}
            />
          )}
          <Filter
            label="Periode"
            value={filters.periode}
            onChange={(periode) => q.set({ periode })}
            options={[
              ['', board === 'daily' ? 'Semua waktu' : 'Semua sesi'],
              ['minggu', 'Minggu ini'],
              ['bulan', 'Bulan ini']
            ]}
          />
          <Filter
            label="Kelas"
            value={filters.kelas}
            onChange={(kelas) => q.set({ kelas })}
            options={[
              ['', 'Semua kelas'],
              ['saya', `Kelas ${user.grade}`]
            ]}
          />
          <Filter
            label="Sekolah"
            value={filters.sekolah}
            onChange={(sekolah) => q.set({ sekolah })}
            options={[
              ['', 'Semua sekolah'],
              ['saya', 'Sekolahku']
            ]}
          />
        </div>
        {(filters.periode || filters.mapel) && (
          <p className="board-hint">
            Rincian per periode dan mapel butuh data server; yang tampil adalah total keseluruhan.
          </p>
        )}

        {rows.length === 0 ? (
          <Empty title="Belum ada peserta" body="Coba longgarkan filternya." />
        ) : (
          <>
            <div className="board-podium">
              {podium.map((r) => (
                <PodiumColumn key={r.place} row={r} />
              ))}
            </div>
            <div className="board-tiers">
              {TIERS.map((tier) => {
                const list = rows.filter(
                  (r) => r.place >= tier.from && r.place <= tier.to && !(r.mine && r.place > 10)
                )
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
                        <Row key={r.place} row={r} />
                      ))}
                    </ul>
                  </section>
                )
              })}
            </div>
          </>
        )}
        <div className="me-bar">
          <span className="me-place">{me.place}</span>
          <Avatar n={user.avatar} src={user.photo} className="me-avatar" />
          <div className="me-body">
            <p className="me-name">Kamu · {user.name}</p>
            <p className="me-delta">
              {myTier?.name ?? 'Podium'}
              {info.delta > 0 && ` · naik ${info.delta}`}
            </p>
          </div>
          <p className="me-score">
            {num(me.score)} <span className="me-unit">{unit}</span>
          </p>
        </div>
      </Wrapper>
    </StudentPage>
  )
}
