import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useDb } from '@/shared/store'
import { average, decimal, resultsOf, STATIC } from '@/shared/student/data'
import { OPERATIONS, RUMATH_COUNT } from '@/shared/student/rumath'
import {
  CoinLink,
  Heading,
  ResultRow,
  StatSection,
  StatTile,
  StudentPage,
  TutorCard,
  useVideos,
  VideoThumb
} from '@/shared/student/ui'
import { Card, Icon } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import PracticeForm from './forms/PracticeForm'

const Wrapper = styled.div`
  .watching {
    margin-top: 20px;
  }
  .watching-title {
    margin-bottom: 12px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .watching-list {
    margin-inline: calc(16px * -1);
    gap: 12px;
    padding-inline: 16px;
    padding-bottom: 4px;
    display: flex;
    overflow-x: auto;
    ${up.sm} {
      margin-inline: 0;
      padding-inline: 0;
    }
  }
  .watching-item {
    width: 200px;
    flex-shrink: 0;
  }
  .watching-name {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .watching-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .practice {
    padding: 20px;
    margin-top: 24px;
    ${up.sm} {
      padding: 24px;
    }
  }
  .all {
    margin-top: 28px;
  }
  .all-title {
    margin-bottom: 4px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .all-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .all-row {
    gap: 16px;
    padding-block: 14px;
    display: flex;
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .all-symbol {
    border-radius: 12px;
    width: 40px;
    height: 40px;
    display: grid;
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    background-color: ${({ theme }) => theme.colors.primarySoft};
    font-weight: 600;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.primary};
  }
  .all-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .all-name {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .all-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .all-chevron {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.faint};
  }
`

const Latest = styled.section`
  .latest-title {
    margin-bottom: 4px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .latest-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
`

export default function Rumath() {
  const videos = useVideos()
  const results = resultsOf(useDb('sResults'), 'rumath')
  const user = useDb('sUser')
  const progress = useDb('sVideoProgress')
  const answered = results.reduce((n, r) => n + r.questions.length, 0)
  const started = videos
    .filter((v) => v.seconds > 0 && !STATIC.continueVideos.includes(v.id))
    .map((v) => v.id)
  const continued = [...started, ...STATIC.continueVideos]
    .map((id) => videos.find((v) => v.id === id))
    .filter((v) => v && (progress[v.id]?.seconds ?? 0) > 0)
    .slice(0, 6)

  return (
    <StudentPage
      title="RUMATH"
      right={<CoinLink />}
      aside={
        <>
          <StatSection title="Statistik RUMATH">
            <StatTile
              tone="primarySoft"
              icon="chart"
              value={decimal(average(results.map((r) => r.score)))}
              label={`Rata-rata nilai · ${results.length} latihan`}
            />
            <StatTile tone="successSoft" icon="target" value={answered} label="Soal dijawab" />
            <StatTile tone="cream" icon="coin" value={user.coin} label="Coin tersisa" />
          </StatSection>
          <Latest>
            <h2 className="latest-title">Latihan terakhir</h2>
            <div className="latest-list">
              {results.slice(0, 4).map((r) => (
                <ResultRow key={r.id} result={r} />
              ))}
            </div>
          </Latest>
          <TutorCard />
        </>
      }
    >
      <Wrapper className="page-content">
        <Heading
          title="RUMATH"
          sub="Matematika dasar + − × ÷ dan soal cerita: tonton videonya, kerjakan soal bersusun, langsung lihat nilainya."
        />
        {continued.length > 0 && (
          <section className="watching">
            <h2 className="watching-title">Lanjutkan nonton</h2>
            <div className="watching-list">
              {continued.map((v) => (
                <Link key={v.id} to={`/student/rumath/video/${v.id}`} className="watching-item">
                  <VideoThumb kind={v.kind} seconds={v.total} progress={v.percent} />
                  <p className="watching-name">{v.title}</p>
                  <p className="watching-meta">
                    Video {v.position} dari {videos.filter((o) => o.kind === v.kind).length}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
        <Card className="practice">
          <PracticeForm videos={videos} />
        </Card>
        <section className="all">
          <h2 className="all-title">Semua video</h2>
          <div className="all-list">
            {OPERATIONS.map((o) => {
              const list = videos.filter((v) => v.kind === o.name)
              if (!list.length) return null
              return (
                <Link key={o.name} to={`/student/rumath/video/${list[0].id}`} className="all-row">
                  <span className="all-symbol">{o.symbol}</span>
                  <div className="all-body">
                    <p className="all-name">{o.name}</p>
                    <p className="all-meta">
                      {list.length} video · latihan {RUMATH_COUNT} soal
                    </p>
                  </div>
                  <Icon name="chevron-right" className="all-chevron" />
                </Link>
              )
            })}
          </div>
        </section>
      </Wrapper>
    </StudentPage>
  )
}
