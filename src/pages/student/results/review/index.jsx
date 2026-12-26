import { Link } from 'react-router-dom'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import QuestionBody from '@/shared/components/Question'
import { StudentPage } from '@/shared/student/ui'
import { Badge, cx, Icon, Segment, useQuery } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import useResult from '../hooks/useResult'
import Options from './components/Options'
import ShortAnswer from './components/ShortAnswer'
import Stacked from './components/Stacked'
import Statements from './components/Statements'

const Wrapper = styled.div`
  .review {
    margin-inline: auto;
    max-width: 680px;
  }
  .review-title {
    margin-bottom: 12px;
    display: none;
    font-size: 24px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    ${up.lg} {
      display: block;
    }
  }
  .review-tally {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
  }
  .numbers {
    margin-inline: calc(16px * -1);
    gap: 8px;
    padding-inline: 16px;
    margin-top: 12px;
    padding-bottom: 4px;
    display: flex;
    overflow-x: auto;
  }
  .number {
    border-radius: 12px;
    width: 40px;
    height: 40px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    place-items: center;
    flex-shrink: 0;
  }
  .number.is-current {
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.ink};
  }
  .review-tabs {
    margin-top: 16px;
  }
  .review-empty {
    padding-block: 40px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .review-badges {
    gap: 8px;
    margin-top: 20px;
    display: flex;
    align-items: center;
  }
  .review-prompt {
    margin-top: 12px;
    font-size: 18px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.625;
  }
  .explain {
    padding: 20px;
    margin-top: 20px;
  }
  .explain-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .explain-note {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .steps {
    gap: 12px;
    margin-top: 12px;
    display: flex;
    flex-direction: column;
  }
  .step {
    gap: 12px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink};
  }
  .step-number {
    border-radius: 9999px;
    width: 24px;
    height: 24px;
    display: grid;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    font-weight: 600;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .step-text {
    padding-top: 2px;
  }
  .clip {
    padding: 12px;
    border-radius: 16px;
    gap: 12px;
    margin-top: 16px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.surface};
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.primarySoft};
      }
    }
  }
  .clip-icon {
    border-radius: 12px;
    width: 36px;
    height: 36px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.inkSurface};
    place-items: center;
    color: #ffffff;
  }
  .clip-svg {
    width: 16px;
    height: 16px;
  }
  .clip-body {
    flex: 1 1 0%;
  }
  .clip-title {
    display: block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .clip-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .clip-arrow {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .review-nav {
    margin-top: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .arrow {
    border-radius: 9999px;
    width: 44px;
    height: 44px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.primaryFill};
    place-items: center;
    color: #ffffff;
    box-shadow: 0 6px 14px 0 #3f419759;
  }
  .arrow-svg {
    width: 20px;
    height: 20px;
  }
  .arrow-gap {
    width: 44px;
    height: 44px;
  }
  .read {
    gap: 8px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .read-icon {
    width: 16px;
    height: 16px;
  }

  .number.is-benar {
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .number.is-salah {
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .number.is-kosong {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const LABEL = {
  benar: ['success', 'Benar'],
  salah: ['danger', 'Salah'],
  kosong: ['secondary', 'Kosong']
}

export default function Review() {
  const { result, gate } = useResult()
  const query = useQuery()
  if (gate) return gate
  const { questions } = result
  const filter = ['salah', 'benar'].includes(query.get('f')) ? query.get('f') : ''
  const passes = (q) =>
    !filter || (filter === 'benar' ? q.status === 'benar' : q.status !== 'benar')
  const shown = questions.map((q, i) => i).filter((i) => passes(questions[i]))
  const wanted = Number(query.get('n')) - 1
  const index = shown.includes(wanted) ? wanted : shown[0]
  const q = questions[index]
  const at = shown.indexOf(index)
  const base = `/student/results/${result.id}/review`
  const href = (i) =>
    `${base}?${new URLSearchParams({ n: String(i + 1), ...(filter && { f: filter }) })}`
  const count = (s) => questions.filter((item) => item.status === s).length
  const title = result.title.replace(/^RUMATH · /, '')

  return (
    <StudentPage title="Pembahasan" back={`/student/results/${result.id}`}>
      <Wrapper className="page-content">
        <div className="review">
          <h1 className="review-title">Pembahasan · {title}</h1>
          <div className="review-tally">
            <Badge variant="success">{count('benar')} benar</Badge>
            <Badge variant="danger">{count('salah')} salah</Badge>
            <Badge>{count('kosong')} kosong</Badge>
          </div>
          <div className="numbers">
            {questions.map((item, i) => (
              <Link
                key={i}
                to={`${base}?n=${i + 1}`}
                replace
                preventScrollReset
                className={cx('number', i === index && 'is-current', `is-${item.status}`)}
              >
                {i + 1}
              </Link>
            ))}
          </div>
          <Segment
            className="review-tabs"
            flush
            size="lg"
            value={filter || 'semua'}
            items={[
              { key: 'semua', label: 'Semua', to: `${base}?n=1` },
              {
                key: 'salah',
                label: `Salah (${questions.length - count('benar')})`,
                to: `${base}?f=salah`
              },
              { key: 'benar', label: `Benar (${count('benar')})`, to: `${base}?f=benar` }
            ]}
          />
          {!q ? (
            <p className="review-empty">Tidak ada soal di filter ini.</p>
          ) : (
            <>
              <div className="review-badges">
                <Badge>Soal {index + 1}</Badge>
                <Badge variant={LABEL[q.status][0]}>{LABEL[q.status][1]}</Badge>
              </div>
              {q.type !== 'rumath' && (
                <QuestionBody
                  prompt={q.prompt}
                  media={q.media}
                  parts={q.parts}
                  className="review-prompt"
                />
              )}
              {q.type === 'pg' && <Options options={q.options} />}
              {q.type === 'tf' && <Statements statements={q.statements} />}
              {q.type === 'isian' && <ShortAnswer q={q} />}
              {q.type === 'rumath' && <Stacked q={q} />}
              <Card className="explain">
                <p className="explain-title">Pembahasan</p>
                <p className="explain-note">{q.note}</p>
                <ol className="steps">
                  {q.steps.map((step, i) => (
                    <li key={i} className="step">
                      <span className="step-number">{i + 1}</span>
                      <span className="step-text">
                        <MathText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
                {q.video && (
                  <Link to="/student/rumath" className="clip">
                    <span className="clip-icon">
                      <Icon name="play" className="clip-svg" />
                    </span>
                    <span className="clip-body">
                      <span className="clip-title">Video pembahasan</span>
                      <span className="clip-sub">{q.video}</span>
                    </span>
                    <Icon name="arrow-right" className="clip-arrow" />
                  </Link>
                )}
              </Card>
              <div className="review-nav">
                {at > 0 ? (
                  <Link
                    to={href(shown[at - 1])}
                    replace
                    aria-label="Soal sebelumnya"
                    className="arrow"
                  >
                    <Icon name="arrow-left" className="arrow-svg" />
                  </Link>
                ) : (
                  <span className="arrow-gap" />
                )}
                {q.material && (
                  <Link to={q.material} className="read">
                    <Icon name="book-open" className="read-icon" />
                    Baca materi
                  </Link>
                )}
                {at < shown.length - 1 ? (
                  <Link
                    to={href(shown[at + 1])}
                    replace
                    aria-label="Soal berikutnya"
                    className="arrow"
                  >
                    <Icon name="arrow-right" className="arrow-svg" />
                  </Link>
                ) : (
                  <span className="arrow-gap" />
                )}
              </div>
            </>
          )}
        </div>
      </Wrapper>
    </StudentPage>
  )
}
