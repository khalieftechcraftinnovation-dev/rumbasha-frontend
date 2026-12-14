import { useState } from 'react'
import styled from 'styled-components'

import {
  downloadCsv,
  match,
  Page,
  PageHeader,
  Pager,
  Toolbar,
  usePaged
} from '@/shared/admin/common'
import { PAGES, prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Card, FormDialog, Icon, Segment, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

import FragmentPair from './components/FragmentPair'
import LeaderboardTable from './tables/LeaderboardTable'
import { BOARDS, ruleFields } from './utils'

const Wrapper = styled.div`
  .boards {
    gap: 16px;
    display: grid;
    ${up.sm} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    ${up.xl} {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  .board {
    padding: 20px;
  }
  .board-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .board-name {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .board-rules {
    row-gap: 6px;
    margin-top: 12px;
    display: grid;
    font-size: 13px;
    grid-template-columns: 72px 1fr;
  }
  .ranking-head {
    gap: 12px;
    margin-bottom: 12px;
    margin-top: 32px;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
  }
  .ranking-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .ranking-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .ranking-tabs {
    width: 320px;
  }
`

export default function Leaderboard() {
  const q = useQuery()
  const boards = db.useDb('leaderboard')
  const rules = db.useDb('leaderboardRules')
  const board = ['ujikom', 'tryout'].includes(q.get('papan')) ? q.get('papan') : 'daily'
  const rows = [...boards[board]]
    .sort((a, b) => b.score - a.score)
    .map((r, i) => ({ ...r, rank: i + 1 }))
  const filtered = rows.filter(
    (r) => match(r.name, q.get('q')) && (!q.get('sekolah') || r.school === q.get('sekolah'))
  )
  const paged = usePaged(filtered, 15)
  const [rule, setRule] = useState(null)
  const [fix, setFix] = useState(null)
  const create = PAGES['/admin/leaderboard'].CreateButton
  const toolbar = prop('/admin/leaderboard', 'Toolbar')
  const label = BOARDS.find(([k]) => k === board)[1]
  const top = rules.find((r) => r.title.endsWith(label))?.values.top ?? 10

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Atur poin, periode, dan hadiah tiap papan peringkat." />
        <div className="boards">
          {BOARDS.map(([key, name]) => {
            const r = rules.find((c) => c.title.endsWith(name))
            if (!r) return null
            return (
              <Card key={key} className="board">
                <div className="board-head">
                  <p className="board-name">{name}</p>
                  <Button variant="secondary" size="sm" onClick={() => setRule(r)}>
                    <Icon name="pencil" /> Edit
                  </Button>
                </div>
                <dl className="board-rules">
                  {[
                    ['Periode', r.values.periode],
                    ['Reset', r.values.reset],
                    ['Poin', r.values.poin],
                    ['Hadiah', r.values.hadiah]
                  ].map(([term, value]) => (
                    <FragmentPair key={term} term={term} value={value} />
                  ))}
                </dl>
              </Card>
            )
          })}
        </div>
        <div className="ranking-head">
          <div>
            <p className="ranking-title">{label} · semua waktu</p>
            <p className="ranking-sub">
              {rows.length} siswa · {top} tampil di aplikasi
            </p>
          </div>
          <Segment
            className="ranking-tabs"
            value={board}
            items={BOARDS.slice(0, 3).map(([key, name]) => ({
              key,
              label: name,
              to: `/admin/leaderboard?papan=${key}`
            }))}
          />
        </div>
        <Toolbar
          placeholder={toolbar.placeholder}
          filters={toolbar.filters}
          right={
            <Button
              variant="ghost"
              onClick={() =>
                downloadCsv(
                  `leaderboard-${board}.csv`,
                  ['Peringkat', 'Siswa', 'Asal sekolah', 'Poin'],
                  filtered.map((r) => [r.rank, r.name, r.school, r.score])
                )
              }
            >
              <Icon name="download" /> Export
            </Button>
          }
        />
        <LeaderboardTable rows={paged.rows} board={board} setFix={setFix} />
        <Pager {...paged} />
        <FormDialog
          key={rule?.title ?? 'rule'}
          open={Boolean(rule)}
          onClose={() => setRule(null)}
          title={rule?.title}
          fields={create[0].fields?.length ? ruleFields(create) : []}
          values={rule?.values}
          onSubmit={(values) =>
            db.set('leaderboardRules', (list) =>
              list.map((r) =>
                r.title === rule.title
                  ? { ...r, values: { ...values, top: Number(values.top) } }
                  : r
              )
            )
          }
        />
        <FormDialog
          key={`fix-${fix?.id}`}
          open={Boolean(fix)}
          onClose={() => setFix(null)}
          title={`Koreksi poin ${fix?.name}`}
          fields={[
            {
              name: 'points',
              label: 'Poin Daily Quiz',
              type: 'number',
              hint: 'Dipakai bila ada kecurangan atau salah input.'
            }
          ]}
          values={{ points: fix?.score }}
          onSubmit={({ points }) =>
            db.set('leaderboard', (b) => ({
              ...b,
              daily: b.daily.map((r) =>
                r.id === fix.id ? { ...r, score: Number(points) || 0 } : r
              )
            }))
          }
        />
      </Wrapper>
    </Page>
  )
}
