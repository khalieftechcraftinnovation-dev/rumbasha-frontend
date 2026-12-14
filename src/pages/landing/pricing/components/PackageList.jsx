import { EASE, Motion, Presence } from '@/components/motion'

import { Cards } from '../styles'
import PackageCard from './PackageCard'

export default function PackageList({ tab }) {
  return (
    <Presence mode="wait">
      <Cards key={tab.id} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
        {tab.pakets.map((paket, i) => (
          <Motion
            key={paket.name.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 * i, ease: EASE }}
            whileHover={{ y: -6 }}
          >
            <PackageCard paket={paket} featured={i === 1} />
          </Motion>
        ))}
      </Cards>
    </Presence>
  )
}
