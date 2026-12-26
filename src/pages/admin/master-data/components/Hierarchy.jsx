import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { masterDataService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { subjectTone } from '@/shared/admin/subjects'
import { Button, ColorIcon, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

import Counts from './Counts'

const Wrapper = styled.div`
  gap: 12px;
  display: flex;
  flex-direction: column;
  .node {
    border-radius: 16px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: ${({ theme }) => theme.colors.card};
  }
  .node-head {
    gap: 12px;
    padding-inline: 16px;
    padding-block: 12px;
    display: flex;
    cursor: pointer;
    align-items: center;
    list-style-type: none;
  }
  .node-icon {
    width: 36px;
    height: 36px;
  }
  .node-name {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .node-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .node-caret {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
    ${transition};
  }
  .node-body {
    padding-inline: 16px;
    padding-block: 8px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .branch {
    padding-block: 4px;
  }
  .branch-head {
    border-radius: 12px;
    gap: 8px;
    padding-inline: 8px;
    padding-block: 8px;
    display: flex;
    cursor: pointer;
    align-items: center;
    list-style-type: none;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .branch-caret {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.subtle};
    ${transition};
  }
  .branch-tag {
    border-radius: 6px;
    padding-inline: 6px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .branch-name {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .chapters {
    margin-left: 24px;
    padding-left: 12px;
    border-left-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .chapter {
    padding-block: 6px;
  }
  .chapter-row {
    gap: 8px;
    padding-inline: 8px;
    display: flex;
    align-items: center;
  }
  .kicker {
    font-size: 10px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.faint};
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .chapter-name {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .chapter-link {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    ${hover} {
      &:hover {
        text-decoration-line: underline;
      }
    }
  }
  .topics {
    gap: 6px;
    margin-top: 6px;
    padding-left: 8px;
    display: flex;
    flex-wrap: wrap;
  }
  .topic {
    border-radius: 8px;
    padding-inline: 8px;
    padding-block: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }

  .node[open] > .node-head > .node-caret {
    rotate: 90deg;
  }
  .branch[open] > .branch-head > .branch-caret {
    rotate: 90deg;
  }
`

const Note = styled.p`
  padding-block: 8px;
  padding-inline: 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.subtle};
`

const loadChildren = (type, parentId) => () =>
  masterDataService.list({ type, parent_id: parentId, per_page: 100 }).then((res) => res.data)

/** Anak satu node diambil saat node dibuka pertama kali, bukan sekaligus. */
function Lazy({ type, parentId, children }) {
  const { data, loading, error, refetch } = useFetch(loadChildren(type, parentId), [type, parentId])
  if (loading) return <PageLoader compact label="Memuat…" />
  if (error)
    return (
      <ErrorNote>
        Gagal memuat: {errorText(error)}{' '}
        <Button variant="outline" size="sm" onClick={refetch}>
          Coba lagi
        </Button>
      </ErrorNote>
    )
  if (!data.length) return <Note>Belum ada data.</Note>
  return children(data)
}

/** <details> yang memberi tahu isinya kalau sudah pernah dibuka. */
function Node({ className, children }) {
  const [opened, setOpened] = useState(false)
  return (
    <details className={className} onToggle={(e) => e.currentTarget.open && setOpened(true)}>
      {children(opened)}
    </details>
  )
}

const usageOf = (row) => ({
  pdf: row.usage?.modules ?? 0,
  soal: row.usage?.questions ?? 0,
  img: row.usage?.images ?? 0
})

/** Filter bank soal membaca id (bukan nama) dari URL; level yang tidak diketahui dilewati. */
const questionsHref = (subject, field, chapter) => {
  const params = {
    jenjang: field.grade?.education_level?.id ?? field.grade?.education_level_id,
    kelas: field.grade?.id ?? field.grade_id,
    mapel: subject.id,
    bidang: field.id,
    bab: chapter.id
  }
  const entries = Object.entries(params).filter(([, v]) => v)
  return `/admin/questions?${new URLSearchParams(entries)}`
}

function Chapters({ subject, field }) {
  return (
    <Lazy type="chapter" parentId={field.id}>
      {(chapters) => (
        <ul className="chapters">
          {chapters.map((chapter) => (
            <li key={chapter.id} className="chapter">
              <div className="chapter-row">
                <span className="kicker">Bab</span>
                <span className="chapter-name">{chapter.name}</span>
                <Link to={questionsHref(subject, field, chapter)} className="chapter-link">
                  Lihat soal
                </Link>
                <Counts {...usageOf(chapter)} />
              </div>
              {chapter.usage?.children > 0 && (
                <div className="topics">
                  <span className="kicker">{chapter.usage.children} subbab</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </Lazy>
  )
}

function Fields({ subject, tone }) {
  const [bg, color] = tone
  return (
    <Lazy type="subject_field" parentId={subject.id}>
      {(fields) =>
        fields.map((field) => (
          <Node key={field.id} className="branch">
            {(opened) => (
              <>
                <summary className="branch-head">
                  <Icon name="chevron-right" className="branch-caret" />
                  <span className="branch-tag" style={{ background: bg, color }}>
                    Bidang
                  </span>
                  <span className="branch-name">
                    {field.name}
                    {field.grade?.name && ` · ${field.grade.name}`}
                  </span>
                  <Counts {...usageOf(field)} />
                </summary>
                {opened && <Chapters subject={subject} field={field} />}
              </>
            )}
          </Node>
        ))
      }
    </Lazy>
  )
}

export default function Hierarchy() {
  const { data, loading, error, refetch } = useFetch(
    () =>
      masterDataService
        .list({ type: 'subject', per_page: 100, status: 'active' })
        .then((res) => res.data),
    []
  )
  if (loading) return <PageLoader compact label="Memuat hirarki…" />
  if (error)
    return (
      <ErrorNote>
        Gagal memuat hirarki: {errorText(error)}{' '}
        <Button variant="outline" size="sm" onClick={refetch}>
          Coba lagi
        </Button>
      </ErrorNote>
    )
  if (!data.length) return <Note>Belum ada mapel.</Note>

  return (
    <Wrapper>
      {data.map((subject) => {
        const tone = subjectTone(subject.name)
        return (
          <Node key={subject.id} className="node">
            {(opened) => (
              <>
                <summary className="node-head">
                  <ColorIcon mapel={subject.name} className="node-icon" />
                  <span className="node-name">{subject.name}</span>
                  <span className="node-count">{subject.usage?.children ?? 0} bidang</span>
                  <Counts {...usageOf(subject)} />
                  <Icon name="chevron-right" className="node-caret" />
                </summary>
                <div className="node-body">
                  {opened && <Fields subject={subject} tone={tone} />}
                </div>
              </>
            )}
          </Node>
        )
      })}
    </Wrapper>
  )
}
