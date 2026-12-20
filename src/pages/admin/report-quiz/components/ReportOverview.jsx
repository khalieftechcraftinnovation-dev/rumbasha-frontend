import styled from 'styled-components'

import ChartCard from '@/shared/admin/components/ChartCard'
import StatCard, { CARD_STYLE } from '@/shared/admin/components/StatCard'
import { ColumnChart, LineChart } from '@/shared/components/charts'
import { up } from '@/styles/theme'

import { toOverview } from '../overview'

const Box = styled.div`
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
`

export default function ReportOverview({ data }) {
  const view = toOverview(data)
  return (
    <Box>
      <div className="report-cards">
        {view.cards.map((c, i) => (
          <StatCard
            key={c.label}
            {...c}
            tone={CARD_STYLE.daily[i]?.[0]}
            icon={CARD_STYLE.daily[i]?.[1]}
          />
        ))}
      </div>
      <div className="report-charts">
        {view.hasTrend && (
          <ChartCard title="Tren nilai rata-rata" sub="Per minggu, 12 minggu terakhir">
            <LineChart {...view.line} height={220} />
          </ChartCard>
        )}
        {view.hasColumn && (
          <ChartCard
            title="Sebaran nilai"
            sub="Jumlah pengerjaan per rentang · rentang terbanyak disorot"
          >
            <ColumnChart {...view.column} height={236} />
          </ChartCard>
        )}
      </div>
    </Box>
  )
}
