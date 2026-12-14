import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useDb } from '@/shared/store'
import {
  average,
  dailyUsed,
  decimal,
  EXTRA_COST,
  FREE_DAILY,
  num,
  resultsOf,
  useStats
} from '@/shared/student/data'
import {
  CoinLink,
  Delta,
  Heading,
  ResultRow,
  StatSection,
  StatTile,
  StudentPage,
  TutorCard
} from '@/shared/student/ui'
import { Card, ColorIcon } from '@/shared/ui'
import { up } from '@/styles/theme'

import DailyForm from './forms/DailyForm'

const Wrapper = styled.div`
  .quota {
    padding: 16px;
    border-radius: 20px;
    gap: 16px;
    margin-top: 20px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.accentSoft};
    align-items: center;
  }
  .quota-icon {
    border-radius: 16px;
    width: 44px;
    height: 44px;
    display: grid;
    background-color: #ffffff;
    place-items: center;
    flex-shrink: 0;
  }
  .quota-art {
    width: 28px;
    height: 28px;
  }
  .quota-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .quota-row {
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    justify-content: space-between;
  }
  .quota-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .quota-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .quota-track {
    border-radius: 9999px;
    margin-top: 8px;
    height: 8px;
    background-color: #ffffff;
    overflow: hidden;
  }
  .quota-fill {
    border-radius: 9999px;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.primary};
  }
  .quota-note {
    margin-top: 6px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .form-panel {
    padding: 20px;
    margin-top: 20px;
    ${up.sm} {
      padding: 24px;
    }
  }
  .history {
    margin-top: 28px;
  }
  .history-head {
    margin-bottom: 4px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }
  .history-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .history-all {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
  .history-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
`

export default function DailyQuiz() {
  const { results, history, me, delta } = useStats()
  const user = useDb('sUser')
  const used = dailyUsed(history)
  const daily = resultsOf(results, 'daily')

  return (
    <StudentPage
      title="Daily Quiz"
      right={<CoinLink />}
      aside={
        <>
          <StatSection title="Statistik kamu" detail="/student/profile/history">
            <StatTile
              tone="primarySoft"
              icon="chart"
              value={decimal(average(daily.map((r) => r.score)))}
              label={`Rata-rata nilai · ${daily.length} quiz`}
            />
            <StatTile tone="accentSoft" icon="star" value={num(me.score)} label="Poin Daily Quiz" />
            <StatTile
              tone="successSoft"
              icon="trophy"
              value={`#${me.rank}`}
              label="Peringkat dari 47 siswa"
              extra={<Delta value={delta} />}
            />
          </StatSection>
          <TutorCard />
        </>
      }
    >
      <Wrapper className="page-content">
        <Heading title="Daily Quiz" sub="Pilih materi dan level. Soalnya dibuat otomatis." />
        <div className="quota">
          <span className="quota-icon">
            <ColorIcon name="daily" tile={false} className="quota-art" />
          </span>
          <div className="quota-body">
            <div className="quota-row">
              <span className="quota-title">Jatah gratis hari ini</span>
              <span className="quota-count">
                {Math.min(used, FREE_DAILY)} dari {FREE_DAILY}
              </span>
            </div>
            <div className="quota-track">
              <div
                className="quota-fill"
                style={{ width: `${(Math.min(used, FREE_DAILY) / FREE_DAILY) * 100}%` }}
              />
            </div>
            <p className="quota-note">
              Setelah habis, {EXTRA_COST} coin per quiz. Coin kamu: {user.coin}.
            </p>
          </div>
        </div>
        <Card className="form-panel">
          <DailyForm />
        </Card>
        <section className="history">
          <div className="history-head">
            <h2 className="history-title">Riwayat</h2>
            <Link to="/student/profile/history" className="history-all">
              Semua
            </Link>
          </div>
          <div className="history-list">
            {daily.slice(0, 5).map((r) => (
              <ResultRow key={r.id} result={r} />
            ))}
          </div>
        </section>
      </Wrapper>
    </StudentPage>
  )
}
