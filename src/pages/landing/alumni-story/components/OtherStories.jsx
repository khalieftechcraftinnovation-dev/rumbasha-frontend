import { Link } from 'react-router-dom'

import { STORY_UI } from '@/content/alumni'
import useLocalized from '@/hooks/useLocalized'

import { Arrow, OtherCard, OthersGrid, OthersHead, PlainTitle } from '../styles'

export default function OtherStories({ story }) {
  const { l } = useLocalized()

  return (
    <div style={{ marginTop: 96 }}>
      <OthersHead>
        <PlainTitle>{l(STORY_UI.othersTitle)}</PlainTitle>
        <Link to="/#alumni">
          {l(STORY_UI.seeAll)} <Arrow>→</Arrow>
        </Link>
      </OthersHead>
      <OthersGrid>
        {story.others.map((o) => (
          <OtherCard key={o.name}>
            <div>
              <img src={o.photo} alt={o.name} width={60} height={60} loading="lazy" />
              <div>
                <p>{o.name}</p>
                <p>{o.meta}</p>
              </div>
            </div>
            <p>{l(o.body)}</p>
            <a href="#">
              {l(STORY_UI.readStory)} <Arrow>→</Arrow>
            </a>
          </OtherCard>
        ))}
      </OthersGrid>
    </div>
  )
}
