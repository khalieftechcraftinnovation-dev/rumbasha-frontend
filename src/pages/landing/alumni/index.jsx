import Breadcrumbs from '@/components/common/Breadcrumbs'
import CtaBanner from '@/components/common/CtaBanner'
import { Reveal } from '@/components/motion'
import { Accent, Eyebrow } from '@/components/ui'
import { ALUMNI_UI, FEATURED_STORIES } from '@/content/alumni'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import useLocalized from '@/hooks/useLocalized'

import StoryCard from './components/StoryCard'
import Testimonials from './components/Testimonials'
import { Container, Hero, Intro, Stories, StoriesGrid } from './styles'

export default function AlumniPage() {
  useDocumentTitle('alumni')
  const { l } = useLocalized()

  return (
    <>
      <Hero>
        <Container>
          <Breadcrumbs items={[{ label: ALUMNI_UI.crumb }]} />
          <Intro>
            <Eyebrow>{l(ALUMNI_UI.eyebrow)}</Eyebrow>
            <h1>
              {l(ALUMNI_UI.titleA)}
              <Accent>{l(ALUMNI_UI.titleAccent)}</Accent>
              {l(ALUMNI_UI.titleB)}
            </h1>
            <p>{l(ALUMNI_UI.intro)}</p>
          </Intro>
        </Container>
      </Hero>

      <Stories>
        <StoriesGrid>
          {FEATURED_STORIES.map((s, i) => (
            <Reveal key={s.name} delay={0.1 * i} y={30}>
              <StoryCard story={s} />
            </Reveal>
          ))}
        </StoriesGrid>
      </Stories>

      <Testimonials />

      <CtaBanner />
    </>
  )
}
