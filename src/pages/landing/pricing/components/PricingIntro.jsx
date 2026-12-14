import { Link } from 'react-router-dom'

import { Motion, Presence } from '@/components/motion'
import { PRICING_UI } from '@/content/pricing'
import useLocalized from '@/hooks/useLocalized'

import { Crumbs, Intro } from '../styles'

export default function PricingIntro({ tab }) {
  const { l } = useLocalized()

  return (
    <>
      <Crumbs aria-label="Breadcrumb">
        <Link to="/">{l(PRICING_UI.home)}</Link>
        <span className="sep">›</span>
        <span className="cur">{l(PRICING_UI.crumb)}</span>
      </Crumbs>

      <Intro>
        <Presence mode="wait">
          <Motion
            key={tab.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p>{l(tab.eyebrow)}</p>
            <h1>{l(tab.title)}</h1>
            <p>{l(tab.desc)}</p>
          </Motion>
        </Presence>
      </Intro>
    </>
  )
}
