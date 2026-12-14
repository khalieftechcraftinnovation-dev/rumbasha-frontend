import { EASE } from '@/components/motion'
import useLocalized from '@/hooks/useLocalized'

import { CenterHead, PlainTitle, Step, Steps, Timeline, TimelineLine } from '../styles'

export default function StoryTimeline({ story }) {
  const { l } = useLocalized()

  return (
    <>
      <CenterHead>
        <PlainTitle>{l(story.journeyTitle)}</PlainTitle>
        <p>{l(story.journeyIntro)}</p>
      </CenterHead>
      <Timeline>
        <TimelineLine
          tag="span"
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <Steps stagger={0.18}>
          {story.journey.map((s, i) => (
            <Step key={s.title.id} $last={i === story.journey.length - 1}>
              <span>{i + 1}</span>
              <div>
                <p>{l(s.date)}</p>
                <h3>{l(s.title)}</h3>
                <p>{l(s.body)}</p>
              </div>
            </Step>
          ))}
        </Steps>
      </Timeline>
    </>
  )
}
