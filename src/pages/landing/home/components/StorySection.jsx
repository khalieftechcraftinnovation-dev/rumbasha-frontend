import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'

import { PlayIcon } from '@/components/icons'
import { Motion, Presence, Reveal } from '@/components/motion'
import { Accent, anim, SectionTitle } from '@/components/ui'
import { STORY } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const PlayWrap = styled.span`
  display: grid;
  place-items: center;
`

const PlayRing = styled.span`
  position: absolute;
  inset: 4px;
  border-radius: 9999px;
  border: 2px solid rgb(255 255 255 / 0.7);
  ${anim.pulseRing}
`

const PlaySvg = styled(PlayIcon)`
  position: relative;
  height: 100%;
  width: 100%;
  transition:
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    scale 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`

function Play({ style }) {
  return (
    <PlayWrap style={{ position: 'absolute', ...style }}>
      <PlayRing className="motion-safe-anim" />
      <PlaySvg />
    </PlayWrap>
  )
}

const Section = styled.section`
  padding-inline: 20px;
  padding-bottom: 100px;
`

const Head = styled(Reveal)`
  text-align: center;
`

const List = styled.div`
  margin-inline: auto;
  margin-top: 46px;
  max-width: 1200px;

  & > :not(:last-child) {
    margin-bottom: 40px;
  }
`

const Cover = styled.img`
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;
  transition:
    transform 1.2s cubic-bezier(0, 0, 0.2, 1),
    scale 1.2s cubic-bezier(0, 0, 0.2, 1);
`

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgb(14 17 104 / 0.05), rgb(14 17 104 / 0.75));
`

const Line = styled.span`
  margin-top: 8px;
  display: block;
  height: 2px;
  width: 180px;
  transform-origin: left;
  background-color: rgb(255 255 255 / 0.8);
  transition:
    transform 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    scale 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`

const CardBtn = styled.button`
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  border-radius: 24px;
  text-align: left;
  height: ${({ $main }) => ($main ? 320 : 330)}px;

  ${({ $main }) => $main && `${up.sm} { height: 440px; }`}

  ${hover} {
    &:hover ${Cover} {
      scale: 1.05;
    }
    &:hover ${PlaySvg} {
      scale: 1.1;
    }
    &:hover ${Line} {
      scale: 1.25 1;
    }
  }
`

const MainTitle = styled.p`
  position: absolute;
  bottom: 40px;
  left: 24px;
  right: 24px;
  max-width: 640px;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.36;
  letter-spacing: 0.03em;
  color: #fff;

  ${up.sm} {
    left: 40px;
    font-size: 40px;
  }
`

const Grid = styled.div`
  display: grid;
  gap: 20px;

  ${up.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

const CardText = styled.div`
  position: absolute;
  bottom: 33px;
  left: 32px;
  right: 32px;
  color: #fff;

  p:first-child {
    font-size: 32px;
    font-weight: 700;
    line-height: 1.36;
    letter-spacing: 0.03em;
  }
  p:last-child {
    margin-top: 10px;
    font-size: 22px;
    line-height: 1.5;
  }
`

/* ---------- Modal video ---------- */

const Backdrop = styled(Motion)`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  background-color: rgb(14 17 104 / 0.7);
  padding: 20px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
`

const Dialog = styled(Motion)`
  position: relative;
  aspect-ratio: 16 / 9;
  width: 100%;
  max-width: 960px;
  overflow: hidden;
  border-radius: 24px;
  background-color: ${({ theme }) => theme.colors.navy};
  box-shadow: ${({ theme }) => theme.shadows.xl2};

  & > img {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
    opacity: 0.4;
  }
`

const DialogBody = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  text-align: center;
  color: #fff;

  p:nth-of-type(1) {
    margin-top: 24px;
    font-size: 24px;
    line-height: ${2 / 1.5};
    font-weight: 700;
  }
  p:nth-of-type(2) {
    margin-top: 8px;
    color: rgb(255 255 255 / 0.8);
  }
`

const CloseBtn = styled.button`
  position: absolute;
  right: 16px;
  top: 16px;
  display: grid;
  height: 40px;
  width: 40px;
  place-items: center;
  border-radius: 9999px;
  background-color: rgb(255 255 255 / 0.15);
  font-size: 20px;
  line-height: 1.4;
  color: #fff;
  ${transition}

  ${hover} {
    &:hover {
      background-color: rgb(255 255 255 / 0.3);
    }
  }
`

function VideoModal({ video, onClose }) {
  const { l } = useLocalized()
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <Backdrop
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <Dialog
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={video.image} alt="" />
        <DialogBody>
          <div>
            <span
              style={{
                position: 'relative',
                display: 'block',
                margin: '0 auto',
                height: 80,
                width: 80
              }}
            >
              <Play style={{ inset: 0 }} />
            </span>
            <p>{video.title}</p>
            <p>{l(STORY.placeholder)}</p>
          </div>
        </DialogBody>
        <CloseBtn type="button" onClick={onClose} aria-label={l(STORY.close)}>
          ×
        </CloseBtn>
      </Dialog>
    </Backdrop>
  )
}

export default function StorySection() {
  const { l } = useLocalized()
  const [video, setVideo] = useState(null)

  return (
    <Section>
      <Head>
        <SectionTitle>
          {l(STORY.title)}
          <Accent>{l(STORY.titleAccent)}</Accent>
        </SectionTitle>
      </Head>

      <List>
        <Reveal>
          <CardBtn
            type="button"
            $main
            onClick={() => setVideo({ title: l(STORY.mainTitle), image: STORY.mainImage })}
          >
            <Cover src={STORY.mainImage} alt={l(STORY.mainAlt)} loading="lazy" />
            <Shade />
            <Play style={{ left: '50%', top: 90, height: 100, width: 100, translate: '-50% 0' }} />
            <MainTitle>{l(STORY.mainTitle)}</MainTitle>
          </CardBtn>
        </Reveal>

        <Grid>
          {STORY.items.map((s, i) => (
            <Reveal key={s.name} delay={0.12 * i}>
              <CardBtn
                type="button"
                onClick={() =>
                  setVideo({ title: `${l(STORY.storyPrefix)} ${s.name}`, image: s.image })
                }
              >
                <Cover
                  src={s.image}
                  alt={l(STORY.illustration).replace('{name}', s.name)}
                  style={{ objectPosition: '50% 28%' }}
                  loading="lazy"
                />
                <Shade />
                <Play style={{ right: 40, top: 80, height: 100, width: 100 }} />
                <CardText>
                  <p>{s.name}</p>
                  <Line />
                  <p>{l(s.subtitle)}</p>
                </CardText>
              </CardBtn>
            </Reveal>
          ))}
        </Grid>
      </List>

      {createPortal(
        <Presence>
          {video && <VideoModal key="video" video={video} onClose={() => setVideo(null)} />}
        </Presence>,
        document.body
      )}
    </Section>
  )
}
