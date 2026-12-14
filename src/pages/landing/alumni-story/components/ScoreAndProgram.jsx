import { EASE } from '@/components/motion'
import { STORY_UI } from '@/content/alumni'
import useLocalized from '@/hooks/useLocalized'

import {
  Bar,
  BarCol,
  Bars,
  BarValue,
  CardHead,
  Chart,
  GreenBadge,
  GridLine,
  ProgramCard,
  ProgramCta,
  ProgramHalo,
  ScoreCard,
  TwoCol
} from '../styles'

function CheckWhite() {
  return (
    <svg viewBox="0 0 20 20" style={{ height: 20, width: 20, flexShrink: 0 }} aria-hidden>
      <circle cx="10" cy="10" r="9" fill="#fff" />
      <path
        d="M6 10.2l2.6 2.6L14 7.6"
        fill="none"
        stroke="#3f4197"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ScoreChart({ scores }) {
  return (
    <Chart>
      {[100, 75, 50, 25, 0].map((v) => (
        <GridLine key={v} style={{ bottom: `${(v / 100) * 200 + 24}px` }}>
          <span>{v}</span>
          <span />
        </GridLine>
      ))}
      <Bars>
        {scores.map((s, i) => {
          const last = i === scores.length - 1
          return (
            <BarCol key={i}>
              <BarValue
                tag="span"
                $last={last}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + 0.12 * i }}
              >
                {s}
              </BarValue>
              <Bar
                $last={last}
                initial={{ height: 0 }}
                whileInView={{ height: (s / 100) * 200 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.12 * i, ease: EASE }}
              />
              <span>TO #{i + 1}</span>
            </BarCol>
          )
        })}
      </Bars>
    </Chart>
  )
}

export default function ScoreAndProgram({ story }) {
  const { l } = useLocalized()

  return (
    <TwoCol>
      <ScoreCard>
        <CardHead>
          <div>
            <h3>{l(STORY_UI.scoreTitle)}</h3>
            <p>{l(story.scoreSub)}</p>
          </div>
          <GreenBadge>{l(story.scoreBadge)}</GreenBadge>
        </CardHead>
        <ScoreChart scores={story.scores} />
      </ScoreCard>

      <ProgramCard delay={0.1}>
        <ProgramHalo aria-hidden />
        <p>{l(STORY_UI.programEyebrow)}</p>
        <h3>{l(story.program.name)}</h3>
        <p>{l(story.program.meta)}</p>
        <ul>
          {story.program.features.map((f) => (
            <li key={f.id}>
              <CheckWhite />
              {l(f)}
            </li>
          ))}
        </ul>
        <ProgramCta to={story.program.href}>{l(STORY_UI.seePackage)}</ProgramCta>
      </ProgramCard>
    </TwoCol>
  )
}
