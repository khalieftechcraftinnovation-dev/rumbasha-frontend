import FaqSection from '@/components/common/FaqSection'
import { PRICING_FAQ, PRICING_UI } from '@/content/pricing'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import useLocalized from '@/hooks/useLocalized'

import CompareSection from './components/CompareSection'
import JoinSteps from './components/JoinSteps'
import PackageList from './components/PackageList'
import PricingIntro from './components/PricingIntro'
import TabPicker from './components/TabPicker'
import usePricingTab from './hooks/usePricingTab'
import { Hero, Inner, Note, Triangle, Triangles } from './styles'

export default function PricingPage() {
  useDocumentTitle('pricing')
  const { l } = useLocalized()
  const { activeId, tab, select } = usePricingTab()

  return (
    <>
      <Hero>
        <Triangles aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <Triangle
              key={i}
              tag="span"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + 0.1 * i, type: 'spring', stiffness: 200, damping: 14 }}
            />
          ))}
        </Triangles>

        <Inner>
          <PricingIntro tab={tab} />
          <TabPicker activeId={activeId} onSelect={select} />
          <PackageList tab={tab} />

          <Note>{l(tab.note)}</Note>
        </Inner>
      </Hero>

      <CompareSection tab={tab} />

      <JoinSteps />

      <FaqSection items={PRICING_FAQ} title={PRICING_UI.faqTitle} paddingTop={96} />
    </>
  )
}
