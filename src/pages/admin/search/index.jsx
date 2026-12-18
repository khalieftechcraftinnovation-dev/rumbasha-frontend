import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { match, Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import DataTag from '@/shared/admin/components/DataTag'
import * as db from '@/shared/store'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  .hits {
    gap: 20px;
    display: grid;
    ${up.xl} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .hit-card {
    padding: 20px;
  }
  .hit-title {
    gap: 8px;
    margin-bottom: 8px;
    display: flex;
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .hit-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .hit-link {
    padding-block: 10px;
    display: block;
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .hit-name {
    display: block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .hit-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function Search() {
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const users = db.useDb('users')
  const questions = db.useDb('questions')
  const materials = db.useDb('materials')
  const quizzes = db.useDb('quizzes')
  const groups = [
    [
      'User',
      users.filter((u) => match(`${u.name} ${u.email}`, q)),
      (u) => [u.name, u.email, `/admin/users/${u.id}`]
    ],
    [
      'Soal',
      questions.filter((s) => match(`${s.code} ${s.text}`, q)),
      (s) => [s.text, s.code, `/admin/questions/${s.id}`]
    ],
    [
      'Materi',
      materials.filter((m) => match(m.title, q)),
      (m) => [m.title, `${m.mapel} · ${m.bab}`, `/admin/materials/${m.id}`]
    ],
    [
      'Quiz',
      quizzes.filter((z) => match(z.name, q)),
      (z) => [z.name, z.type, `/admin/quizzes/${z.id}`]
    ]
  ]
  const total = groups.reduce((n, [, rows]) => n + rows.length, 0)
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader
          title="Pencarian"
          desc={q ? `${total} hasil untuk “${q}”.` : 'Ketik kata kunci di kolom pencarian.'}
        />
        <div className="hits">
          {q &&
            groups
              .filter(([, rows]) => rows.length)
              .map(([name, rows, view]) => (
                <DataCard key={name} className="hit-card">
                  <p className="hit-title">
                    {name} <DataTag>{rows.length}</DataTag>
                  </p>
                  <div className="hit-list">
                    {rows.slice(0, 8).map((r) => {
                      const [title, sub, to] = view(r)
                      return (
                        <Link key={to} to={to} className="hit-link">
                          <span className="hit-name">{title}</span>
                          <span className="hit-sub">{sub}</span>
                        </Link>
                      )
                    })}
                  </div>
                </DataCard>
              ))}
        </div>
      </Wrapper>
    </Page>
  )
}
