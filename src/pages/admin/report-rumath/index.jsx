import styled from 'styled-components'

import { downloadCsv, Page, PageHeader } from '@/shared/admin/common'
import ChartCard from '@/shared/admin/components/ChartCard'
import StatCard, { CARD_STYLE } from '@/shared/admin/components/StatCard'
import { ColumnChart } from '@/shared/components/charts'
import * as db from '@/shared/store'
import { Button, Icon } from '@/shared/ui'
import { up } from '@/styles/theme'

import ReportRumathTable from './tables/ReportRumathTable'

const Wrapper = styled.div`
  .report-range {
    margin-bottom: 16px;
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
  .report-chart {
    margin-top: 20px;
  }
  .report-table {
    margin-top: 20px;
  }
`

export default function ReportRumath() {
  const rows = db.useDb('reportRumath')
  const info = db.useDb('reportPages').rumath
  const head = ['Jenis', 'Sesi', 'Peserta', 'Rata-rata benar', 'Soal tersulit', 'Coin terpakai']
  const keys = ['kind', 'sessions', 'players', 'avg', 'hardest', 'coins']
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Latihan berhitung siswa SD dan SMP.">
          <Button
            variant="ghost"
            onClick={() =>
              downloadCsv(
                'report-rumath.csv',
                head,
                rows.map((r) => keys.map((k) => r[k]))
              )
            }
          >
            <Icon name="download" /> Export Excel
          </Button>
        </PageHeader>
        <p className="report-range">Oktober 2026 – sekarang</p>
        <div className="report-cards">
          {info.cards.map((c, i) => (
            <StatCard
              key={c.label}
              {...c}
              tone={CARD_STYLE.rumath[i]?.[0]}
              icon={CARD_STYLE.rumath[i]?.[1]}
            />
          ))}
        </div>
        {info.column && (
          <ChartCard
            className="report-chart"
            title={info.sections[0]?.[0]}
            sub={info.sections[0]?.[1]}
          >
            <ColumnChart {...info.column} />
          </ChartCard>
        )}
        <div className="report-table">
          <ReportRumathTable rows={rows} head={head} keys={keys} />
        </div>
      </Wrapper>
    </Page>
  )
}
