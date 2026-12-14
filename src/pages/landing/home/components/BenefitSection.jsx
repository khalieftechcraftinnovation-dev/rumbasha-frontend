import { useCallback, useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'

import { ArrowLeft, ArrowRight, PyramidDecor } from '@/components/icons'
import { EASE, Motion, Presence, Reveal, useReducedMotion } from '@/components/motion'
import { anim } from '@/components/ui'
import { BENEFIT } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  position: relative;
  overflow-x: clip;
  padding-inline: 20px;
  padding-bottom: 120px;
`

const Circle = styled.div`
  position: absolute;
  left: -79px;
  top: 536px;
  display: none;
  height: 260px;
  width: 260px;
  border-radius: 9999px;
  background-color: rgb(63 65 151 / 0.04);
  ${up.lg} {
    display: block;
  }
`

const Pyramid = styled(PyramidDecor)`
  position: absolute;
  right: 20px;
  top: 650px;
  display: none;
  width: 146px;
  rotate: 122deg;
  opacity: 0.12;
  ${up.lg} {
    display: block;
  }
`

const BannerWrap = styled(Reveal)`
  position: relative;
  margin-inline: auto;
  max-width: 1220px;
  filter: drop-shadow(0 18px 30px rgb(247 132 51 / 0.35));
`

const Banner = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background:
    radial-gradient(120% 140% at 0% 0%, rgb(255 255 255 / 0.28), transparent 55%),
    radial-gradient(70% 120% at 100% 100%, rgb(224 95 5 / 0.3), transparent 55%),
    linear-gradient(180deg, #ffa86b, #f78433);
  padding: 40px 24px;
  text-align: center;

  ${up.lg} {
    height: 124px;
    padding-block: 0;
    padding-top: 40px;
  }

  p {
    position: relative;
    letter-spacing: 0.03em;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.36;
    color: ${({ theme }) => theme.colors.navy};

    ${up.sm} {
      font-size: 28px;
    }
  }
`

const Bubble = styled.span`
  position: absolute;
  border-radius: 9999px;
`

const Tail = styled.svg`
  margin-inline: auto;
  margin-top: -1px;
  display: block;
  height: 22px;
  width: 44px;
`

const Intro = styled(Reveal)`
  margin-inline: auto;
  margin-top: 54px;
  max-width: 1000px;
  text-align: center;
  font-size: 18px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};
`

const Carousel = styled.div`
  position: relative;
  margin-inline: auto;
  margin-top: 56px;
  max-width: 1200px;
`

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const NavBtn = styled.button`
  display: grid;
  height: 48px;
  width: 48px;
  place-items: center;
  border-radius: 9999px;
  color: ${({ theme }) => theme.colors.orange};
  ${transition}

  svg {
    height: 48px;
    width: 48px;
  }

  ${hover} {
    &:hover {
      translate: ${({ $dir }) => ($dir < 0 ? '-4px' : '4px')} 0;
      background-color: rgb(247 132 51 / 0.1);
    }
  }
`

const Photo = styled.div`
  position: relative;
  height: 200px;
  width: 200px;

  ${up.sm} {
    height: 240px;
    width: 240px;
  }
`

const Dashed = styled.div`
  position: absolute;
  inset: -12px;
  border-radius: 9999px;
  border: 2px dashed rgb(247 132 51 / 0.7);
  ${anim.spinSlow}
`

const RingBg = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.ring};
  box-shadow: ${({ theme }) => theme.shadows.photo};
`

const Mask = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 9999px;
  border: 6px solid #fff;
`

const Slide = styled(Motion)`
  position: absolute;
  inset: -14px;

  img {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
`

const Badge = styled(Motion)`
  position: absolute;
  left: -32px;
  top: 10px;
  display: grid;
  height: 76px;
  width: 76px;
  place-items: center;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.orange};
  font-size: 36px;
  line-height: ${2.5 / 2.25};
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.cta};
`

const Caption = styled.div`
  position: relative;
  margin-top: 40px;
  min-height: 110px;
  text-align: center;

  h3 {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.36;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.colors.indigo};

    ${up.sm} {
      font-size: 18px;
    }
  }
  p {
    margin-inline: auto;
    margin-top: 15px;
    max-width: 660px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

const Dots = styled.div`
  margin-top: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`

const DotBtn = styled.button`
  position: relative;
  display: grid;
  height: 16px;
  width: 16px;
  place-items: center;
`

const DotFill = styled.span`
  display: block;
  border-radius: 9999px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  height: ${({ $active }) => ($active ? 10 : 8)}px;
  width: ${({ $active }) => ($active ? 10 : 8)}px;
  background-color: ${({ $active }) => ($active ? '#f78433' : '#d9dcef')};

  ${hover} {
    ${DotBtn}:hover & {
      background-color: ${({ $active }) => ($active ? '#f78433' : 'rgb(247 132 51 / 0.5)')};
    }
  }
`

const draw = keyframes`
  from { stroke-dashoffset: 44; }
  to { stroke-dashoffset: 0; }
`

const Progress = styled.svg`
  position: absolute;
  inset: 0;
  rotate: -90deg;

  circle {
    stroke-dasharray: 44;
    animation: ${draw} 5s linear forwards;
  }
`

export default function BenefitSection() {
  const { l } = useLocalized()
  const reduced = useReducedMotion()
  const items = BENEFIT.items
  const count = items.length
  const [[index, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const item = items[index]

  const go = useCallback((d) => setState(([i]) => [(i + d + count) % count, d]), [count])

  useEffect(() => {
    if (paused || reduced) return undefined
    const id = setTimeout(() => go(1), 5000)
    return () => clearTimeout(id)
  }, [index, paused, reduced, go])

  return (
    <Section onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Circle aria-hidden />
      <Pyramid uid="keunggulan-pyramid" className="motion-safe-anim" />

      <BannerWrap y={20}>
        <Banner>
          <Bubble
            aria-hidden
            style={{
              right: -48,
              top: -80,
              height: 192,
              width: 192,
              background: 'rgb(255 255 255 / 0.12)'
            }}
          />
          <Bubble
            aria-hidden
            style={{
              bottom: -96,
              left: '8%',
              height: 160,
              width: 160,
              background: 'rgb(255 255 255 / 0.08)'
            }}
          />
          <p>{l(BENEFIT.banner)}</p>
        </Banner>
        <Tail viewBox="0 0 44 22" aria-hidden>
          <path d="M0 0h44L22 22z" fill="#f78433" />
        </Tail>
      </BannerWrap>

      <Intro delay={0.1}>{l(BENEFIT.intro)}</Intro>

      <Carousel>
        <Row>
          <NavBtn type="button" $dir={-1} onClick={() => go(-1)} aria-label={l(BENEFIT.prev)}>
            <ArrowLeft />
          </NavBtn>

          <Photo>
            <Dashed aria-hidden className="motion-safe-anim" />
            <RingBg />
            <Mask>
              <Presence initial={false}>
                <Slide
                  key={index}
                  initial={{ opacity: 0, x: 80 * dir, scale: 1.15, rotate: 6 * dir }}
                  animate={{ opacity: 1, x: 0, scale: 1, rotate: -2 }}
                  exit={{ opacity: 0, x: -80 * dir, scale: 0.9 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <img src={item.image} alt="" loading="lazy" />
                </Slide>
              </Presence>
            </Mask>
            <Badge
              key={`badge-${index}`}
              initial={{ scale: 0.4, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            >
              {index + 1}
            </Badge>
          </Photo>

          <NavBtn type="button" $dir={1} onClick={() => go(1)} aria-label={l(BENEFIT.next)}>
            <ArrowRight />
          </NavBtn>
        </Row>

        <Caption aria-live="polite">
          <Presence mode="wait" initial={false}>
            <Motion
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <h3>{l(item.title)}</h3>
              <p>{l(item.body)}</p>
            </Motion>
          </Presence>
        </Caption>

        <Dots>
          {items.map((it, i) => (
            <DotBtn
              key={it.title.id}
              type="button"
              onClick={() => setState([i, i > index ? 1 : -1])}
              aria-label={`${l(BENEFIT.goTo)} ${i + 1}`}
            >
              <DotFill $active={i === index} />
              {i === index && !paused && !reduced && (
                <Progress key={index} viewBox="0 0 16 16" aria-hidden>
                  <circle cx="8" cy="8" r="7" fill="none" stroke="#f78433" strokeWidth="1.2" />
                </Progress>
              )}
            </DotBtn>
          ))}
        </Dots>
      </Carousel>
    </Section>
  )
}
