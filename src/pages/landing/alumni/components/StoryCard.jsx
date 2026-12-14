import { ALUMNI_UI } from '@/content/alumni'
import useLocalized from '@/hooks/useLocalized'

import { StoryBtn, StoryDiv, StoryImg, StoryLink, StoryShade, StoryText } from '../styles'

export default function StoryCard({ story }) {
  const { l } = useLocalized()
  const content = (
    <>
      <StoryImg
        src={story.image}
        alt={`${l(ALUMNI_UI.illustration)} ${story.name}`}
        loading="lazy"
      />
      <StoryShade aria-hidden />
      <StoryText>
        <p>
          {story.name} <span style={{ color: 'rgb(255 255 255 / 0.5)' }}>·</span>{' '}
          <span style={{ color: 'rgb(255 255 255 / 0.8)' }}>{l(story.school)}</span>
        </p>
        <h2>{l(story.headline)}</h2>
        <StoryBtn>{story.href ? l(ALUMNI_UI.readStory) : l(ALUMNI_UI.comingSoon)}</StoryBtn>
      </StoryText>
    </>
  )
  return story.href ? (
    <StoryLink to={story.href}>{content}</StoryLink>
  ) : (
    <StoryDiv>{content}</StoryDiv>
  )
}
