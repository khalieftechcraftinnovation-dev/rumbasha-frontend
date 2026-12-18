import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useDb } from '@/shared/store'
import { useMaterials } from '@/shared/student/data'
import { pdfBlocks } from '@/shared/student/pdf'
import { useStudent } from '@/shared/student/profile'
import { Cover, StudentPage, TutorCard, useVideos, VideoThumb } from '@/shared/student/ui'
import { Empty, Icon, Segment, useQuery } from '@/shared/ui'
import { hover } from '@/styles/theme'

import Hit from './components/Hit'

const Wrapper = styled.div`
  .finder {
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
    border-radius: 24px;
    padding-left: 44px;
    padding-right: 16px;
    height: 48px;
    width: 100%;
    font-size: 15px;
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
  .search-tabs {
    margin-top: 16px;
  }
  .count {
    margin-top: 20px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .hits {
    margin-top: 8px;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .recent {
    margin-top: 24px;
  }
  .recent-title {
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .recent-list {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
  }
  .recent-chip {
    border-radius: 16px;
    gap: 8px;
    padding-block: 6px;
    padding-left: 12px;
    padding-right: 8px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.surface};
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .recent-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .recent-remove {
    border-radius: 9999px;
    width: 20px;
    height: 20px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.subtle};
    ${hover} {
      &:hover {
        background-color: #ffffff;
      }
    }
  }
  .recent-x {
    width: 12px;
    height: 12px;
  }
`

const HitCover = styled(Cover)`
  height: 68px;
  width: 92px;
  flex-shrink: 0;
`

const HitThumb = styled(VideoThumb)`
  height: 68px;
  width: 92px;
  flex-shrink: 0;
`

const RECENT_KEY = 'rumbasha_recent_search'

const DEFAULT_RECENT = ['hukum newton', 'kpk dan fpb', 'teks narasi']

const readRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) ?? DEFAULT_RECENT
  } catch {
    return DEFAULT_RECENT
  }
}

export default function Search() {
  const q = useQuery()
  const navigate = useNavigate()
  const term = q.get('q').trim()
  const type = q.get('tipe')
  const user = useStudent()
  const materials = useMaterials().filter((m) => m.jenjang === user.jenjang)
  const quizzes = useDb('quizzes')
  const videos = useVideos()
  const [text, setText] = useState(term)
  const [recent, setRecent] = useState(readRecent)
  const [now] = useState(Date.now)

  useEffect(() => {
    setText(term)
    if (!term) return
    const next = [
      term.toLowerCase(),
      ...readRecent().filter((r) => r !== term.toLowerCase())
    ].slice(0, 6)
    setRecent(next)
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next))
    } catch {
      /* abaikan */
    }
  }, [term])

  const has = (s) => s.toLowerCase().includes(term.toLowerCase())
  const hits = []
  if (term && (!type || type === 'pdf'))
    materials
      .filter((m) => has(`${m.title} ${m.bab}`))
      .forEach((m) =>
        hits.push(
          <Hit
            key={`m${m.id}`}
            to={`/student/modules/${m.id}`}
            thumb={<HitCover mapel={m.mapel} small />}
            crumb={`Modul › ${m.mapel} › ${m.bidang}`}
            title={m.title}
            body={pdfBlocks(m, 1).find((b) => b.kind === 'p')?.text}
            meta={`${m.pages} halaman`}
          />
        )
      )
  if (term && (!type || type === 'quiz'))
    quizzes
      .filter(
        (z) =>
          z.detail &&
          ['ujikom', 'tryout'].includes(z.detail.kind) &&
          z.detail.status === 'aktif' &&
          Date.parse(z.detail.endsAt) >= now &&
          has(z.name)
      )
      .forEach((z) => {
        const start = new Date(z.detail.startsAt)
        hits.push(
          <Hit
            key={`q${z.id}`}
            to="/student/exams"
            thumb={<HitCover mapel={z.detail.subject} small />}
            crumb="Uji Kom & Tryout"
            title={z.name}
            body={`${start.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} ${start.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} · ${z.count} soal · perlu kode akses`}
          />
        )
      })
  if (term && (!type || type === 'video'))
    videos
      .filter((v) => has(`${v.title} ${v.kind}`))
      .forEach((v) =>
        hits.push(
          <Hit
            key={`v${v.id}`}
            to={`/student/rumath/video/${v.id}`}
            thumb={<HitThumb kind={v.kind} seconds={v.total} />}
            crumb={`RUMATH › ${v.kind}`}
            title={v.title}
            body={v.description}
          />
        )
      )
  const href = (t) => `/student/search?${new URLSearchParams({ q: term, ...(t && { tipe: t }) })}`

  return (
    <StudentPage title="Cari" aside={<TutorCard />}>
      <Wrapper className="page-content">
        <form
          className="finder"
          onSubmit={(e) => {
            e.preventDefault()
            navigate(`/student/search?q=${encodeURIComponent(text.trim())}`)
          }}
        >
          <Icon name="search" className="finder-icon" />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            name="q"
            placeholder="Cari materi, PDF, atau quiz…"
            autoFocus
            className="finder-input"
          />
        </form>
        <Segment
          className="search-tabs"
          size="lg"
          value={type || 'semua'}
          items={[
            { key: 'semua', label: 'Semua', to: href('') },
            { key: 'pdf', label: 'PDF', to: href('pdf') },
            { key: 'quiz', label: 'Quiz', to: href('quiz') },
            { key: 'video', label: 'Video', to: href('video') }
          ]}
        />
        {term ? (
          <>
            <p className="count">
              {hits.length} hasil untuk “{term}”
            </p>
            <div className="hits">{hits}</div>
            {!hits.length && <Empty title="Tidak ketemu" body="Coba kata kunci lain." />}
          </>
        ) : (
          <section className="recent">
            <h2 className="recent-title">Coba cari</h2>
            <div className="recent-list">
              {recent.map((r) => (
                <span key={r} className="recent-chip">
                  <Icon name="history" className="recent-icon" />
                  <Link to={`/student/search?q=${encodeURIComponent(r)}`}>{r}</Link>
                  <button
                    type="button"
                    aria-label={`Hapus pencarian ${r}`}
                    onClick={() => {
                      const next = recent.filter((i) => i !== r)
                      setRecent(next)
                      try {
                        localStorage.setItem(RECENT_KEY, JSON.stringify(next))
                      } catch {
                        /* abaikan */
                      }
                    }}
                    className="recent-remove"
                  >
                    <Icon name="x" className="recent-x" />
                  </button>
                </span>
              ))}
            </div>
          </section>
        )}
      </Wrapper>
    </StudentPage>
  )
}
