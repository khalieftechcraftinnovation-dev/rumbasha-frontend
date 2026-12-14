import { Link } from 'react-router-dom'
import styled from 'styled-components'

import NotFoundPage from '@/pages/landing/not-found'
import { StudentPage } from '@/shared/student/ui'
import { Button, cx, Icon, Rumbi } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { hover } from '@/styles/theme'

import useResult from './hooks/useResult'

const Wrapper = styled.div`
  .score {
    margin-inline: auto;
    max-width: 400px;
    text-align: center;
  }
  .score-rumbi {
    margin-inline: auto;
    height: 150px;
  }
  .score-label {
    margin-top: 16px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .score-value {
    font-size: 64px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.03em;
    line-height: 1;
  }
  .score-headline {
    margin-top: 12px;
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .score-message {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .tallies {
    margin-inline: auto;
    margin-top: 28px;
    max-width: 400px;
    display: grid;
    border-block-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .tally {
    padding-inline: 12px;
    padding-block: 12px;
  }
  .tally.has-left {
    border-left-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .tally.has-bottom {
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .tally-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .tally-value {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .repeat {
    padding: 20px;
    margin-inline: auto;
    margin-top: 24px;
    max-width: 400px;
  }
  .repeat-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .repeat-list {
    margin-top: 8px;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .repeat-row {
    gap: 12px;
    padding-block: 12px;
    display: flex;
    align-items: center;
  }
  .repeat-icon {
    border-radius: 12px;
    width: 36px;
    height: 36px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.primary};
  }
  .repeat-svg {
    width: 16px;
    height: 16px;
  }
  .repeat-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .repeat-name {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .repeat-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .repeat-link {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .result-actions {
    gap: 8px;
    margin-inline: auto;
    margin-top: 24px;
    max-width: 400px;
    display: flex;
    flex-direction: column;
  }
`

const Share = styled.button`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.ink};
  .share-icon {
    width: 20px;
    height: 20px;
  }
`

const KIND = { daily: 'Daily Quiz', ujikom: 'Uji Kom', tryout: 'Tryout', rumath: 'RUMATH' }

const BACK = {
  daily: '/student/daily-quiz',
  ujikom: '/student/exams',
  tryout: '/student/exams',
  rumath: '/student/rumath'
}

export default function Result() {
  const result = useResult()
  if (!result) return <NotFoundPage overlay />
  const { stats } = result
  const cells = [
    ['Benar', stats.benar],
    ['Salah', stats.salah],
    ['Kosong', stats.kosong],
    ['Poin', stats.poin ? `+${stats.poin}` : 0],
    ['Peringkat', stats.rank],
    ['Waktu', stats.waktu]
  ]
  const share = () =>
    navigator
      .share?.({ title: 'Rumbasha', text: `Nilai ${result.score} di ${result.title}` })
      .catch(() => {})

  return (
    <StudentPage
      title={`Hasil ${KIND[result.type]}`}
      back={BACK[result.type]}
      right={
        <Share type="button" onClick={share} aria-label="Bagikan">
          <Icon name="share-2" className="share-icon" />
        </Share>
      }
    >
      <Wrapper className="page-content">
        <div className="score">
          <Rumbi pose={result.mascot} className="score-rumbi" />
          <p className="score-label">Nilai kamu</p>
          <p className="score-value">{result.score}</p>
          <p className="score-headline">{result.headline}</p>
          <p className="score-message">{result.message}</p>
        </div>
        <div className="tallies">
          {cells.map(([label, value], i) => (
            <div
              key={label}
              className={cx('tally', i % 3 > 0 && 'has-left', i < 3 && 'has-bottom')}
            >
              <p className="tally-label">{label}</p>
              <p className="tally-value">{value}</p>
            </div>
          ))}
        </div>
        {result.repeat.length > 0 && (
          <Card className="repeat">
            <p className="repeat-title">Perlu diulang</p>
            <div className="repeat-list">
              {result.repeat.map((r) => (
                <div key={r.title} className="repeat-row">
                  <span className="repeat-icon">
                    <Icon name="file-text" className="repeat-svg" />
                  </span>
                  <div className="repeat-body">
                    <p className="repeat-name">{r.title}</p>
                    <p className="repeat-count">{r.wrong} soal salah</p>
                  </div>
                  {r.href && (
                    <Link to={r.href} className="repeat-link">
                      Baca
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}
        <div className="result-actions">
          <Button size="lg" to={`/student/results/${result.id}/review`}>
            Lihat pembahasan
          </Button>
          <Button size="lg" variant="ghost" to={result.board || '/student/leaderboard'}>
            Lihat peringkat quiz ini
          </Button>
        </div>
      </Wrapper>
    </StudentPage>
  )
}
