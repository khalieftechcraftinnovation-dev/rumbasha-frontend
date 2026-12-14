import Breadcrumbs from '@/components/common/Breadcrumbs'
import { EASE, Motion, Reveal } from '@/components/motion'
import { Eyebrow } from '@/components/ui'
import { STORY_UI } from '@/content/alumni'
import useLocalized from '@/hooks/useLocalized'

import {
  Accepted,
  Container,
  GreenBadge,
  Hero,
  HeroGrid,
  Meta,
  Name,
  PhotoBox,
  PhotoImg,
  PulseRing,
  Quote,
  Stat,
  Stats,
  Tri,
  WatchBtn
} from '../styles'

export default function StoryHero({ story }) {
  const { l, lang } = useLocalized()

  return (
    <Hero>
      <Container>
        <Breadcrumbs
          items={[{ label: STORY_UI.crumbParent, to: '/alumni' }, { label: story.name }]}
        />
        <HeroGrid>
          <Motion
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{ position: 'relative' }}
          >
            <div
              aria-hidden
              style={{ position: 'absolute', bottom: -8, left: -36, display: 'grid' }}
            >
              <Tri />
              <Tri />
            </div>
            <PhotoBox>
              <PhotoImg src={story.image} alt={l(story.imageAlt)} />
              <WatchBtn type="button">
                <span>
                  <PulseRing className="motion-safe-anim" />
                  <svg
                    viewBox="0 0 12 12"
                    style={{ marginLeft: 2, height: 12, width: 12 }}
                    aria-hidden
                  >
                    <path d="M2 1l9 5-9 5z" fill="#fff" />
                  </svg>
                </span>
                {l(STORY_UI.watch)}
              </WatchBtn>
            </PhotoBox>
          </Motion>

          <div>
            <Reveal>
              <Eyebrow>{l(STORY_UI.eyebrow)}</Eyebrow>
              <Name>{story.name}</Name>
              <Meta>{l(story.meta)}</Meta>
            </Reveal>
            <Accepted delay={0.1}>
              <span>
                <img
                  src={story.accepted.logo}
                  alt={l(story.accepted.logoAlt)}
                  width={42}
                  height={50}
                  loading="lazy"
                />
              </span>
              <div>
                <p>{l(STORY_UI.acceptedAt)}</p>
                <p>{story.accepted.school}</p>
              </div>
              <GreenBadge>{l(story.accepted.badge)}</GreenBadge>
            </Accepted>
            <Stats>
              {story.stats.map((s, i) => (
                <Stat key={s.label.id} $first={i === 0} $highlight={s.highlight}>
                  <p>{lang === 'en' && s.valueEn ? s.valueEn : s.value}</p>
                  <p>{l(s.label)}</p>
                </Stat>
              ))}
            </Stats>
            <Quote delay={0.2}>
              <p>{l(story.quote)}</p>
            </Quote>
          </div>
        </HeroGrid>
      </Container>
    </Hero>
  )
}
