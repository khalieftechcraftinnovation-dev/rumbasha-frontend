import { Progress } from 'antd'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { quizReportService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import DataPager from '@/shared/admin/components/DataPager'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, useQuery } from '@/shared/ui'
import { theme, up } from '@/styles/theme'

import { KIND_LABEL } from '../quizzes/constants'
import { num, REPORT_PER_PAGE } from './constants'
import ReportDetailTable from './tables/ReportDetailTable'

const Wrapper = styled.div`
  .report-grid {
    gap: 20px;
    display: grid;
    ${up.xl} {
      grid-template-columns: minmax(0, 1fr) 400px;
    }
  }
  .hard-card {
    padding: 20px;
    height: fit-content;
  }
  .hard-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .hard-sub {
    margin-bottom: 12px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .hard-list {
    gap: 16px;
    display: flex;
    flex-direction: column;
  }
  .hard-row {
    gap: 12px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    justify-content: space-between;
  }
  .hard-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    color: ${({ theme }) => theme.colors.ink};
  }
  .hard-pct {
    font-weight: 600;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.ink};
  }
  .hard-meta {
    margin-bottom: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const HARD_SHOWN = 10

export default function ReportDetail() {
  const { id } = useParams()
  const q = useQuery()
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(REPORT_PER_PAGE)
  const search = q.get('q') || undefined

  // Hasil ditandai dengan id quiz-nya: data quiz sebelumnya tidak boleh tampil saat id berganti
  const report = useFetch(
    async () => ({
      id,
      res: await quizReportService.get(id, { search, page, per_page: size })
    }),
    [id, search, page, size]
  )
  // Soal sudah urut dari persentase benar terendah (paling sering salah)
  const stats = useFetch(async () => ({ id, res: await quizReportService.questions(id) }), [id])

  if (report.error?.status === 404) return <NotFoundPage overlay />
  const reportRes = report.data?.id === id ? report.data.res : null
  const statsRes = stats.data?.id === id ? stats.data.res : null
  const quiz = reportRes?.data?.quiz
  const participants = reportRes?.data?.participants ?? []
  const total = reportRes?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))
  const hard = (statsRes?.questions ?? []).slice(0, HARD_SHOWN)

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader
          title={quiz?.name ?? 'Detail laporan'}
          desc={
            quiz
              ? `${KIND_LABEL[quiz.type] ?? quiz.type} · ${quiz.participants} peserta · rata-rata ${num(quiz.average_score)}`
              : ''
          }
          back="/admin/report-quiz"
        />
        <div className="report-grid">
          <div>
            <DataToolbar placeholder="Cari nama atau kode siswa" />
            {report.error && (
              <ErrorNote>
                Gagal memuat laporan: {errorText(report.error)}{' '}
                <Button variant="outline" size="sm" onClick={report.refetch}>
                  Coba lagi
                </Button>
              </ErrorNote>
            )}
            <ReportDetailTable rows={participants} loading={report.loading} />
            <DataPager page={page} pages={pages} size={size} total={total} />
          </div>
          <DataCard className="hard-card">
            <p className="hard-title">Soal paling sering salah</p>
            <p className="hard-sub">Persentase siswa yang menjawab benar</p>
            {stats.loading && <PageLoader compact label="Memuat…" />}
            {stats.error && (
              <ErrorNote>
                Gagal memuat analisis soal: {errorText(stats.error)}{' '}
                <Button variant="outline" size="sm" onClick={stats.refetch}>
                  Coba lagi
                </Button>
              </ErrorNote>
            )}
            <div className="hard-list">
              {hard.map((h) => (
                <div key={h.id}>
                  <div className="hard-row">
                    <span className="hard-text">
                      <MathText text={h.question} />
                    </span>
                    <span className="hard-pct">{num(h.correct_percent, 0)}%</span>
                  </div>
                  <p className="hard-meta">
                    Soal {h.no} · {h.code} · {h.wrong_count} salah · {h.unanswered_count} kosong
                  </p>
                  <Progress
                    percent={Number(h.correct_percent) || 0}
                    showInfo={false}
                    strokeColor="#E36A20"
                    trailColor={theme.colors.surface}
                    size={{ height: 8 }}
                  />
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      </Wrapper>
    </Page>
  )
}
