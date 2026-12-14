import { Motion, Presence, Reveal } from '@/components/motion'
import { PRICING_UI } from '@/content/pricing'
import useLocalized from '@/hooks/useLocalized'

import { Compare, CompareHead, Inner } from '../styles'
import CompareTable from './CompareTable'
import { PlainTitle } from './JoinSteps'

export default function CompareSection({ tab }) {
  const { l } = useLocalized()

  return (
    <Compare>
      <Inner>
        <CompareHead>
          <PlainTitle>{l(PRICING_UI.compareTitle)}</PlainTitle>
          <p>{l(tab.compareIntro)}</p>
        </CompareHead>
        <Reveal delay={0.1} style={{ marginTop: 40 }}>
          <Presence mode="wait">
            <Motion
              key={tab.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <CompareTable tab={tab} />
            </Motion>
          </Presence>
        </Reveal>
      </Inner>
    </Compare>
  )
}
