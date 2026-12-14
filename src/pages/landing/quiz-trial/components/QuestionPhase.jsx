import {
  Badge,
  Button,
  IconArrowLeft,
  IconArrowRight,
  IconInfo,
  IconTimer,
  Rumbi
} from '@/components/app-ui'
import MathText from '@/components/common/MathText'
import { QUIZ_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'

import {
  Aside,
  AsideCard,
  Bottom,
  HideMobile,
  NextBtn,
  Option,
  Options,
  Progress,
  Prompt,
  QHead,
  QuizMain,
  SaveTip,
  Timer
} from '../styles'
import { fill } from '../utils'
import QuizMedia from './QuizMedia'

export default function QuestionPhase({ session }) {
  const { l } = useLocalized()
  const { questions, lead, index, setIndex, answers, setAnswers, grading, remaining, finish } =
    session
  const q = questions[index]
  const clock =
    remaining === null
      ? '--:--'
      : `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
  const last = index === questions.length - 1

  return (
    <QuizMain>
      <section style={{ position: 'relative', minWidth: 0 }}>
        <QHead>
          <div>
            <p>
              {l(QUIZ_UI.quizOf)} · {lead.name}
            </p>
            <p>{fill(l(QUIZ_UI.questionOf), { n: index + 1, total: questions.length })}</p>
            <Progress>
              <div style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
            </Progress>
          </div>
          <Timer>
            <IconTimer /> {clock}
          </Timer>
        </QHead>
        <Rumbi pose="intip" style={{ position: 'absolute', right: 0, top: 64, height: 56 }} />
        <div style={{ marginTop: 32, display: 'flex', gap: 8 }}>
          <Badge>
            {l(QUIZ_UI.question)} {index + 1}
          </Badge>
          <Badge>{l(QUIZ_UI.multipleChoice)}</Badge>
        </div>
        <QuizMedia media={q.media} position="atas" />
        <Prompt>
          <MathText text={q.prompt} />
        </Prompt>
        <QuizMedia media={q.media} position="bawah" />
        <Options>
          {q.options.map((opt, i) => {
            const active = answers[q.id] === String(i)
            return (
              <Option
                key={i}
                type="button"
                $active={active}
                onClick={() => setAnswers((a) => ({ ...a, [q.id]: String(i) }))}
              >
                <span>{'ABCDE'[i]}</span>
                <MathText text={opt} />
              </Option>
            )
          })}
        </Options>
        <Bottom>
          <Button
            variant="ghost"
            onClick={() => setIndex(Math.max(0, index - 1))}
            disabled={index === 0}
          >
            <IconArrowLeft /> <HideMobile>{l(QUIZ_UI.prev)}</HideMobile>
          </Button>
          <NextBtn onClick={() => (last ? finish() : setIndex(index + 1))} disabled={grading}>
            {last ? (grading ? l(QUIZ_UI.grading) : l(QUIZ_UI.seeResult)) : l(QUIZ_UI.next)}{' '}
            <IconArrowRight />
          </NextBtn>
        </Bottom>
      </section>
      <Aside>
        <AsideCard>
          <div>
            <p>{l(QUIZ_UI.asideTitle)}</p>
            <Badge>{l(QUIZ_UI.free)}</Badge>
          </div>
          <p>{l(QUIZ_UI.asideBody)}</p>
        </AsideCard>
        <SaveTip>
          <span>
            <IconInfo />
          </span>
          <div>
            <p>{l(QUIZ_UI.saveTitle)}</p>
            <p>{l(QUIZ_UI.saveBody)}</p>
          </div>
        </SaveTip>
      </Aside>
    </QuizMain>
  )
}
