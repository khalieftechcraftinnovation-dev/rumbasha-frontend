import { useState } from 'react'
import styled from 'styled-components'

import { Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import DataFormDialog from '@/shared/admin/components/DataFormDialog'
import { PAGES } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Icon, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

import DailyBoard from './components/DailyBoard'
import DailySettingsCard from './components/DailySettingsCard'
import FragmentPair from './components/FragmentPair'
import QuizBoard from './components/QuizBoard'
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
  .board-info {
    margin-top: 12px;
    font-size: 13px;
    line-height: ${1.25 / 0.8125};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .board-link {
    margin-top: 12px;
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
  const rules = db.useDb('leaderboardRules')
  const board = ['ujikom', 'tryout'].includes(q.get('papan')) ? q.get('papan') : 'daily'
  const [rule, setRule] = useState(null)
  const create = PAGES['/admin/leaderboard'].CreateButton

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Atur poin, periode, dan hadiah tiap papan peringkat." />
        <div className="boards">
          {BOARDS.map(([key, name]) => {
            if (key === 'daily') return <DailySettingsCard key={key} />
            // Uji Kom & Tryout: poin per level dan hadiah juara diatur per quiz di backend
            if (key === 'ujikom' || key === 'tryout')
              return (
                <DataCard key={key} className="board">
                  <p className="board-name">{name}</p>
                  <p className="board-info">
                    Poin per level soal dan hadiah juara 1–3 diatur per quiz di langkah “Jadwal &
                    hadiah”. Hadiah dibagikan otomatis pukul 23:59 WIB setelah event selesai.
                  </p>
                  <div className="board-link">
                    <Button variant="secondary" size="sm" to="/admin/quizzes">
                      <Icon name="pencil" /> Atur di menu Quiz
                    </Button>
                  </div>
                </DataCard>
              )
            const r = rules.find((c) => c.title.endsWith(name))
            if (!r) return null
            return (
              <DataCard key={key} className="board">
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
              </DataCard>
            )
          })}
        </div>
        {board === 'daily' ? <DailyBoard /> : <QuizBoard key={board} board={board} />}
        <DataFormDialog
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
      </Wrapper>
    </Page>
  )
}
