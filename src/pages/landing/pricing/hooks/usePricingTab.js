import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { PRICING_TABS } from '@/content/pricing'

const VALID = PRICING_TABS.map((p) => p.id)

/** Tab jenjang aktif; awalnya dibaca dari ?jenjang=. */
export default function usePricingTab() {
  const [params] = useSearchParams()
  const [activeId, setActiveId] = useState(() =>
    VALID.includes(params.get('jenjang')) ? params.get('jenjang') : 'sd'
  )
  const tab = PRICING_TABS.find((p) => p.id === activeId) ?? PRICING_TABS[0]

  const select = (id) => {
    setActiveId(id)
    // Sama seperti aslinya: ganti URL tanpa navigasi
    window.history.replaceState(
      window.history.state,
      '',
      id === 'sd' ? '/pricing' : `/pricing?jenjang=${id}`
    )
  }

  return { activeId, tab, select }
}
