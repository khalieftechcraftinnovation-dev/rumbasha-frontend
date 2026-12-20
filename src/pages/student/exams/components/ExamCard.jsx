import styled from 'styled-components'

import { EXAM_KIND } from '@/shared/student/examQuiz'
import { Badge, Card, Icon } from '@/shared/ui'
import { up } from '@/styles/theme'

import { KIND } from '../constants'
import AccessCodeButton from './AccessCodeButton'

const Wrapper = styled(Card)`
  padding: 16px;
  ${up.sm} {
    padding: 20px;
  }
  .exam-row {
    gap: 16px;
    display: flex;
  }
  .date-box {
    border-radius: 16px;
    height: 56px;
    width: 56px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    place-items: center;
    flex-shrink: 0;
    text-align: center;
  }
  .date-month {
    display: block;
    font-size: 10px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.subtle};
    text-transform: uppercase;
  }
  .date-day {
    display: block;
    font-size: 18px;
    line-height: 1.25;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
  }
  .exam-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .exam-tags {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .exam-kind {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .exam-dot {
    border-radius: 9999px;
    width: 6px;
    height: 6px;
    background-color: ${({ theme }) => theme.colors.success};
  }
  .exam-title {
    margin-top: 4px;
    font-size: 16px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.375;
  }
  .exam-meta {
    margin-top: 2px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .exam-lock {
    gap: 6px;
    margin-top: 8px;
    display: flex;
    font-size: 13px;
    align-items: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .exam-lock-icon {
    width: 14px;
    height: 14px;
  }
`

const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const longDate = (iso) => {
  const d = new Date(iso)
  return `${d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })} pukul ${d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
}

function waitLabel(start, now) {
  const days = Math.ceil((start - now) / 864e5)
  if (days <= 1) return 'Besok'
  return days < 14 ? `${days} hari lagi` : `${Math.round(days / 7)} minggu lagi`
}

// Item dari GET /student/quizzes/upcoming
export default function ExamCard({ quiz, now }) {
  const start = Date.parse(quiz.start_at)
  const date = new Date(start)
  const live = quiz.schedule_status === 'ongoing' && !quiz.locked
  const kind = KIND[EXAM_KIND[quiz.type]]
  const subject = quiz.placement?.subject?.name
  return (
    <Wrapper>
      <div className="exam-row">
        <div className="date-box">
          <span>
            <span className="date-month">{DAYS[date.getDay()]}</span>
            <span className="date-day">{date.getDate()}</span>
          </span>
        </div>
        <div className="exam-body">
          <div className="exam-tags">
            <span className="exam-kind">{kind}</span>
            {live ? (
              <Badge variant="success">
                <span className="exam-dot" />
                Berlangsung
              </Badge>
            ) : (
              <Badge>{waitLabel(start, now)}</Badge>
            )}
          </div>
          <p className="exam-title">{quiz.name}</p>
          <p className="exam-meta">
            {subject ?? 'Semua mapel'} · {quiz.total_questions} soal · {quiz.duration_minutes} menit
          </p>
          {!live && (
            <p className="exam-lock">
              <Icon name="lock" className="exam-lock-icon" />
              Dibuka {longDate(start)}
            </p>
          )}
        </div>
      </div>
      {live && <AccessCodeButton quiz={quiz} resume={quiz.my_status === 'in_progress'} />}
    </Wrapper>
  )
}
