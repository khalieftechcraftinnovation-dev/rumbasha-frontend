import styled from 'styled-components'

import { downloadCsv, Page, PageHeader } from '@/shared/admin/common'
import ChartCard from '@/shared/admin/components/ChartCard'
import DataSegment from '@/shared/admin/components/DataSegment'
import StatCard, { CARD_STYLE } from '@/shared/admin/components/StatCard'
import { ColumnChart, LineChart } from '@/shared/components/charts'
import * as db from '@/shared/store'
import { Button, Icon, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

import ReportQuizTable from './tables/ReportQuizTable'

const Wrapper = styled.div`
  .report-bar {
    gap: 12px;
    margin-bottom: 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
  .report-tabs {
    width: 320px;
  }
  .report-range {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .report-cards {
    gap: 16px;
    display: grid;
    ${up.sm} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    ${up.xl} {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  .report-charts {
    gap: 20px;
    margin-top: 20px;
    display: grid;
    ${up.xl} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .report-table {
    margin-top: 20px;
  }
`

export default function ReportQuiz() {
  const q = useQuery()
  const reports = db.useDb('reports')
  const type = ['daily', 'tryout'].includes(q.get('tipe')) ? q.get('tipe') : 'ujikom'
  const info = db.useDb('reportPages')[type]
  const rows = reports.filter((r) => r.type === type)
  const head = ['Tanggal', 'Quiz', 'Kelas', 'Peserta', 'Rata-rata', 'Tertinggi', 'Terendah']
  const cells = (r) => [r.date, r.name, r.kelas, r.players, r.avg, r.max, r.min]
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Nilai Daily Quiz, Uji Kom, dan Tryout.">
          <Button
            variant="ghost"
            onClick={() => downloadCsv(`report-quiz-${type}.csv`, head, rows.map(cells))}
          >
            <Icon name="download" /> Export Excel
          </Button>
        </PageHeader>
        <div className="report-bar">
          <DataSegment
            className="report-tabs"
            value={type}
            items={[
              { key: 'daily', label: 'Daily Quiz', to: '/admin/report-quiz?tipe=daily' },
              { key: 'ujikom', label: 'Uji Kom', to: '/admin/report-quiz' },
              { key: 'tryout', label: 'Tryout', to: '/admin/report-quiz?tipe=tryout' }
            ]}
          />
          <p className="report-range">{info.range}</p>
        </div>
        <div className="report-cards">
          {info.cards.map((c, i) => (
            <StatCard
              key={c.label}
              {...c}
              tone={CARD_STYLE.daily[i]?.[0]}
              icon={CARD_STYLE.daily[i]?.[1]}
            />
          ))}
        </div>
        <div className="report-charts">
          {info.line && (
            <ChartCard title={info.sections[0]?.[0]} sub={info.sections[0]?.[1]}>
              <LineChart {...info.line} />
            </ChartCard>
          )}
          {info.column && (
            <ChartCard title={info.sections[1]?.[0]} sub={info.sections[1]?.[1]}>
              <ColumnChart {...info.column} />
            </ChartCard>
          )}
        </div>
        <div className="report-table">
          <ReportQuizTable rows={rows} head={head} cells={cells} />
        </div>
      </Wrapper>
    </Page>
  )
}
