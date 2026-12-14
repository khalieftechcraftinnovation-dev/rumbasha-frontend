import Breadcrumbs from '@/components/common/Breadcrumbs'
import CtaBanner from '@/components/common/CtaBanner'
import { Reveal } from '@/components/motion'
import { Eyebrow } from '@/components/ui'
import { ALUMNI_UI, FEATURED_STORIES, STORY_UI } from '@/content/alumni'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import useLocalized from '@/hooks/useLocalized'

import { Container, Soon, SoonBack } from '../styles'

export default function UpcomingStory({ slug }) {
  useDocumentTitle('story')
  const { l } = useLocalized()
  const featured = FEATURED_STORIES.find((s) => s.name.toLowerCase() === slug)
  return (
    <>
      <Soon>
        <Container>
          <Breadcrumbs
            items={[
              { label: STORY_UI.crumbParent, to: '/alumni' },
              { label: featured?.name ?? slug }
            ]}
          />
          <Reveal>
            <Eyebrow style={{ marginTop: 40 }}>{l(ALUMNI_UI.comingSoon)}</Eyebrow>
            <h1>{featured ? l(featured.headline) : l(STORY_UI.soonTitle)}</h1>
            <p>{l(STORY_UI.soonBody)}</p>
            <SoonBack to="/alumni">{l(STORY_UI.back)}</SoonBack>
          </Reveal>
        </Container>
      </Soon>
      <CtaBanner />
    </>
  )
}
