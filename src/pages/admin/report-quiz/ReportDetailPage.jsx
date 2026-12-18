import { Progress } from 'antd'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import NotFoundPage from '@/pages/landing/not-found'
import { Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import * as db from '@/shared/store'
import { theme, up } from '@/styles/theme'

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

export default function ReportDetail() {
  const { id } = useParams()
  const report = db.useDb('reports').find((r) => String(r.id) === id)
  if (!report) return <NotFoundPage overlay />
  const d = report.detail
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader title={d.title} desc={d.sub} back="/admin/report-quiz" />
        <div className="report-grid">
          <ReportDetailTable rows={d.rows} />
          <DataCard className="hard-card">
            <p className="hard-title">Soal paling sering salah</p>
            <p className="hard-sub">Persentase siswa yang menjawab benar</p>
            <div className="hard-list">
              {d.hard.map((h) => (
                <div key={h.meta}>
                  <div className="hard-row">
                    <span className="hard-text">
                      <MathText text={h.text} />
                    </span>
                    <span className="hard-pct">{h.pct}%</span>
                  </div>
                  <p className="hard-meta">{h.meta}</p>
                  <Progress
                    percent={h.pct}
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
