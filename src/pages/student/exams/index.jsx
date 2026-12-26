import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { studentQuizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { MAPEL } from '@/shared/curriculum'
import { dayLabel, decimal, num, today } from '@/shared/student/data'
import { toExamRow } from '@/shared/student/examQuiz'
import {
  Heading,
  MapelPicker,
  StatSection,
  StatTile,
  StudentPage,
  TutorCard
} from '@/shared/student/ui'
import { Button, ColorIcon, Empty, Icon, Segment, useQuery } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import ExamCard from './components/ExamCard'
import { KIND } from './constants'

const Wrapper = styled.div`
  .finder {
    margin-top: 20px;
    position: relative;
  }
  .finder-icon {
    width: 18px;
    height: 18px;
    left: 16px;
    top: 50%;
    position: absolute;
    color: ${({ theme }) => theme.colors.subtle};
    translate: 0 calc(50% * -1);
  }
  .finder-input {
    border-radius: 22px;
    padding-left: 44px;
    padding-right: 16px;
    height: 44px;
    width: 100%;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.surface};
    outline-style: none;
    color: ${({ theme }) => theme.colors.ink};
    &:focus {
      box-shadow: 0 0 0 2px
        color-mix(in oklab, ${({ theme }) => theme.colors.primary} 25%, transparent);
    }
    &::placeholder {
      color: ${({ theme }) => theme.colors.subtle};
    }
  }
  .finder-tabs {
    margin-top: 16px;
  }
  .filter-title {
    margin-bottom: 8px;
    margin-top: 20px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .filter-picker {
    margin-inline: calc(16px * -1);
    padding-inline: 16px;
    ${up.sm} {
      margin-inline: 0;
      padding-inline: 0;
    }
  }
  .upcoming-title {
    margin-bottom: 12px;
    margin-top: 24px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .upcoming-list {
    gap: 12px;
    display: flex;
    flex-direction: column;
  }
  .done-head {
    margin-bottom: 4px;
    margin-top: 32px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }
  .done-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .done-all {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    ${hover} {
      &:hover {
        text-decoration-line: underline;
      }
    }
  }
  .done-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .done-row {
    gap: 12px;
    padding-block: 14px;
    display: flex;
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .done-art {
    width: 48px;
    height: 48px;
  }
  .done-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .done-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .done-kind {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .done-name {
    margin-top: 2px;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .done-note {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .done-chevron {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.faint};
  }
`

export default function Exams() {
  const q = useQuery()
  const navigate = useNavigate()
  const [now] = useState(Date.now)
  const type = q.get('jenis')
  const mapel = q.get('mapel', 'Semua')
  const query = q.get('q')
  const [search, setSearch] = useState(query)

  // Jenis dan pencarian disaring backend; mapel disaring di sini dari nama mapel tiap quiz
  const apiType = { ujikom: 'uji_kom', tryout: 'tryout' }[type]
  const params = { type: apiType, search: query || undefined, per_page: 50 }
  const upcomingList = useFetch(() => studentQuizService.upcoming(params), [apiType, query])
  const historyList = useFetch(() => studentQuizService.history(params), [apiType, query])
  const stats = useFetch(() => studentQuizService.stats({ type: apiType }), [apiType])

  const bySubject = (name) => mapel === 'Semua' || name === mapel
  const upcoming = (upcomingList.data?.data ?? [])
    .filter((z) => bySubject(z.placement?.subject?.name))
    .sort((a, b) => String(a.start_at).localeCompare(String(b.start_at)))
  const done = (historyList.data?.data ?? []).map(toExamRow).filter((r) => bySubject(r.mapel))
  const s = stats.data
  const lastTryout = s?.last_tryout
  const lastRank = lastTryout?.rank?.rank ?? lastTryout?.rank
  const href = (patch) => {
    const params = new URLSearchParams(
      Object.entries({
        jenis: type,
        mapel: mapel === 'Semua' ? '' : mapel,
        q: query,
        ...patch
      }).filter(([, v]) => v)
    )
    return `/student/exams${params.size ? `?${params}` : ''}`
  }

  return (
    <StudentPage
      title="Uji Kom & Tryout"
      aside={
        <>
          <StatSection title="Statistik kamu">
            <StatTile
              tone="primarySoft"
              icon="chart"
              value={s ? decimal(s.average_score) : '–'}
              label={`Rata-rata nilai · ${s?.sessions ?? 0} sesi`}
            />
            <StatTile
              tone="accentSoft"
              icon="star"
              value={s ? num(s.total_points) : '–'}
              label="Poin uji kom + tryout"
            />
            {lastTryout && (
              <StatTile
                tone="successSoft"
                icon="trophy"
                value={lastRank ? `#${lastRank}` : '–'}
                label={`Peringkat di ${lastTryout.name ?? lastTryout.title ?? 'Tryout terakhir'}`}
              />
            )}
          </StatSection>
          <TutorCard />
        </>
      }
    >
      <Wrapper className="page-content">
        <Heading title="Uji Kom & Tryout" sub="Jadwal dari tutor. Masuk pakai kode akses." />
        <form
          className="finder"
          onSubmit={(e) => {
            e.preventDefault()
            navigate(href({ q: search.trim() }))
          }}
        >
          <Icon name="search" className="finder-icon" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari uji kom atau tryout"
            className="finder-input"
          />
        </form>
        <Segment
          className="finder-tabs"
          flush
          size="lg"
          value={type || 'semua'}
          items={[
            { key: 'semua', label: 'Semua', to: href({ jenis: '' }) },
            { key: 'ujikom', label: 'Uji Kom', to: href({ jenis: 'ujikom' }) },
            { key: 'tryout', label: 'Tryout', to: href({ jenis: 'tryout' }) }
          ]}
        />
        <p className="filter-title">Mapel</p>
        <MapelPicker
          compact
          className="filter-picker"
          items={['Semua', ...MAPEL]}
          value={mapel}
          to={(m) => href({ mapel: m === 'Semua' ? '' : m })}
        />

        <h2 className="upcoming-title">Akan datang</h2>
        <div className="upcoming-list">
          {upcoming.map((z) => (
            <ExamCard key={z.id} quiz={z} now={now} />
          ))}
          {upcomingList.loading && <PageLoader compact label="Memuat jadwal…" />}
          {upcomingList.error && (
            <>
              <p role="alert">Gagal memuat jadwal: {errorText(upcomingList.error)}</p>
              <Button variant="outline" size="sm" onClick={upcomingList.refetch}>
                Coba lagi
              </Button>
            </>
          )}
          {!upcoming.length && !upcomingList.loading && !upcomingList.error && (
            <Empty
              title="Belum ada jadwal"
              body={`Tidak ada sesi untuk pilihan ini per ${dayLabel(today(), true)}.`}
            />
          )}
        </div>

        {done.length > 0 && (
          <>
            <div className="done-head">
              <h2 className="done-title">Sudah dikerjakan</h2>
              <Link to="/student/profile/history" className="done-all">
                Semua
              </Link>
            </div>
            <div className="done-list">
              {done.map((r) => (
                <Link key={r.id} to={`/student/results/${r.id}`} className="done-row">
                  {r.type === 'tryout' || !r.mapel ? (
                    <ColorIcon name="ujikom" className="done-art" />
                  ) : (
                    <ColorIcon mapel={r.mapel} className="done-art" />
                  )}
                  <div className="done-body">
                    <p className="done-meta">
                      <span className="done-kind">{KIND[r.type]}</span> · {dayLabel(r.date)}
                    </p>
                    <p className="done-name">{r.title}</p>
                    <p className="done-note">{r.note}</p>
                  </div>
                  <Icon name="chevron-right" className="done-chevron" />
                </Link>
              ))}
            </div>
          </>
        )}
      </Wrapper>
    </StudentPage>
  )
}
