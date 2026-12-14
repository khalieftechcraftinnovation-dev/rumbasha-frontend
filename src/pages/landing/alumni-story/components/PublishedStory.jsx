import { useEffect } from 'react'

import CtaBanner from '@/components/common/CtaBanner'
import useLocalized from '@/hooks/useLocalized'

import { Container, Journey } from '../styles'
import OtherStories from './OtherStories'
import ParentQuote from './ParentQuote'
import ScoreAndProgram from './ScoreAndProgram'
import StoryHero from './StoryHero'
import StoryTimeline from './StoryTimeline'

export default function PublishedStory({ story }) {
  const { lang } = useLocalized()
  useEffect(() => {
    document.title =
      lang === 'en'
        ? `${story.name}'s Success Story — Rumbasha`
        : `Kisah Sukses ${story.name} — Rumbasha`
  }, [lang, story.name])
  return (
    <>
      <StoryHero story={story} />

      <Journey>
        <Container>
          <StoryTimeline story={story} />
          <ScoreAndProgram story={story} />
          <ParentQuote story={story} />
          <OtherStories story={story} />
        </Container>
      </Journey>

      <CtaBanner />
    </>
  )
}
