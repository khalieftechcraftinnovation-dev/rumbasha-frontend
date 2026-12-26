import { Link } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { dailyQuizService, studentProfileService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { toHistoryRow, wibDate } from '@/shared/student/dailyQuiz'
import { decimal, num } from '@/shared/student/data'
import {
  CoinLink,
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
    background-color: ${({ theme }) => theme.colors.card};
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
    background-color: ${({ theme }) => theme.colors.card};
    overflow: hidden;
  }
  .quota-fill {
    border-radius: 9999px;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.primaryFill};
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
  .history-empty {
    padding-block: 16px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .history-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
`

export default function DailyQuiz() {
  const stats = useFetch(() => dailyQuizService.stats(), [])
  const history = useFetch(() => dailyQuizService.history({ per_page: 20 }), [])
  // Pengaturan dan profil hanya mempercantik panel jatah; bila gagal, panel tetap tampil tanpa angkanya
  const settings = useFetch(() => dailyQuizService.getSettings().catch(() => null), [])
  const profile = useFetch(() => studentProfileService.get().catch(() => null), [])

  const rows = (history.data?.data ?? []).map(toHistoryRow)
  const used = rows.filter((r) => r.date === wibDate()).length
  const freePerDay = settings.data?.free_per_day ?? null
  const cost = settings.data?.coin_cost ?? null
  const coin = profile.data?.coin_balance ?? null
  const quota = {
    freeLeft: freePerDay === null ? null : Math.max(0, freePerDay - used),
    cost,
    coin,
    used
  }
  const month = stats.data?.this_month
  const rank = stats.data?.rank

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
              value={month ? decimal(month.average_score) : '–'}
              label={`Rata-rata nilai · ${month?.quizzes ?? 0} quiz bulan ini`}
            />
            <StatTile
              tone="accentSoft"
              icon="star"
              value={month ? num(month.points) : '–'}
              label="Poin Daily Quiz bulan ini"
            />
            <StatTile
              tone="successSoft"
              icon="trophy"
              value={rank ? `#${rank.rank}` : '–'}
              label={rank ? `Peringkat dari ${rank.total} siswa` : 'Belum ikut bulan ini'}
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
              {freePerDay !== null && (
                <span className="quota-count">
                  {Math.min(used, freePerDay)} dari {freePerDay}
                </span>
              )}
            </div>
            {freePerDay !== null && (
              <div className="quota-track">
                <div
                  className="quota-fill"
                  style={{
                    width: `${freePerDay ? (Math.min(used, freePerDay) / freePerDay) * 100 : 100}%`
                  }}
                />
              </div>
            )}
            <p className="quota-note">
              {cost !== null
                ? `Setelah habis, ${cost} coin per quiz.`
                : 'Setelah jatah habis, quiz memakai coin.'}
              {coin !== null && ` Coin kamu: ${num(coin)}.`}
            </p>
          </div>
        </div>
        <Card className="form-panel">
          <DailyForm quota={quota} />
        </Card>
        <section className="history">
          <div className="history-head">
            <h2 className="history-title">Riwayat</h2>
            <Link to="/student/profile/history" className="history-all">
              Semua
            </Link>
          </div>
          <div className="history-list">
            {history.loading && <PageLoader compact label="Memuat riwayat…" />}
            {history.error && (
              <p className="history-empty" role="alert">
                {errorText(history.error)}
              </p>
            )}
            {!history.loading && !history.error && rows.length === 0 && (
              <p className="history-empty">Belum ada Daily Quiz yang dikerjakan.</p>
            )}
            {rows.slice(0, 5).map((r) => (
              <ResultRow key={r.id} result={r} />
            ))}
          </div>
        </section>
      </Wrapper>
    </StudentPage>
  )
}
