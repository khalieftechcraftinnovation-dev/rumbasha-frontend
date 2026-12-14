import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { MAPEL } from '@/shared/curriculum'
import { useDb } from '@/shared/store'
import { average, dayLabel, decimal, num, resultsOf, today } from '@/shared/student/data'
import {
  Heading,
  MapelPicker,
  StatSection,
  StatTile,
  StudentPage,
  TutorCard
} from '@/shared/student/ui'
import { ColorIcon, Empty, Icon, Segment, useQuery } from '@/shared/ui'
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
  const quizzes = useDb('quizzes')
  const results = useDb('sResults')
  const [now] = useState(Date.now)
  const type = q.get('jenis')
  const mapel = q.get('mapel', 'Semua')
  const query = q.get('q')
  const [search, setSearch] = useState(query)

  const matches = (kind, subject, name) =>
    (!type || kind === type) &&
    (mapel === 'Semua' || subject === mapel) &&
    (!query || name.toLowerCase().includes(query.toLowerCase()))
  const upcoming = quizzes
    .filter(
      (z) =>
        z.detail &&
        KIND[z.detail.kind] &&
        z.detail.status === 'aktif' &&
        z.detail.startsAt &&
        Date.parse(z.detail.endsAt) >= now &&
        !results.some((r) => r.quizId === z.id) &&
        matches(z.detail.kind, z.detail.subject, z.name)
    )
    .sort((a, b) => a.detail.startsAt.localeCompare(b.detail.startsAt))
  const subjectOf = (r) =>
    r.mapel ??
    (r.title.includes('IPA') ? 'IPA' : r.title.includes('Matematika') ? 'Matematika' : 'Semua')
  const exams = resultsOf(results, 'ujikom', 'tryout')
  const done = exams.filter((r) => matches(r.type, subjectOf(r), r.title))
  const lastTryout = exams.find((r) => r.type === 'tryout')
  const points = exams.reduce((sum, r) => sum + r.stats.poin, 0)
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
              value={decimal(average(exams.map((r) => r.score)))}
              label={`Rata-rata nilai · ${exams.length} sesi`}
            />
            <StatTile
              tone="accentSoft"
              icon="star"
              value={num(points)}
              label="Poin uji kom + tryout"
            />
            {lastTryout && (
              <StatTile
                tone="successSoft"
                icon="trophy"
                value={
                  lastTryout.listNote?.match(/#\d+/)?.[0] ?? lastTryout.stats.rank.split('/')[0]
                }
                label={`Peringkat di ${lastTryout.title}`}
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
          {!upcoming.length && (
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
                  {r.type === 'tryout' ? (
                    <ColorIcon name="ujikom" className="done-art" />
                  ) : (
                    <ColorIcon mapel={subjectOf(r)} className="done-art" />
                  )}
                  <div className="done-body">
                    <p className="done-meta">
                      <span className="done-kind">{KIND[r.type]}</span> · {dayLabel(r.date)}
                    </p>
                    <p className="done-name">{r.title}</p>
                    <p className="done-note">{r.listNote}</p>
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
