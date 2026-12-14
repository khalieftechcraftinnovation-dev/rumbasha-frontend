import { useRef } from 'react'
import styled from 'styled-components'

import { DotsDecor, HeroBlob, PlusDecor } from '@/components/icons'
import ColorIcon from '@/components/icons/ColorIcon'
import { CountUp, EASE, Motion, useParallax } from '@/components/motion'
import { Accent, anim, OrangeLink, OutlineNavyLink } from '@/components/ui'
import { HERO } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { up } from '@/styles/theme'

const pct = (v, total) => `${(v / total) * 100}%`
const enter = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE }
})

const Section = styled.section`
  position: relative;
  background-color: ${({ theme }) => theme.colors.lavender};
  padding-bottom: 160px;
  padding-top: 132px;
  overflow-x: clip;

  ${up.lg} {
    height: clamp(700px, calc(100svh + 24px), 920px);
    padding-bottom: 0;
    padding-top: 0;
  }
`

const Inner = styled.div`
  position: relative;
  margin-inline: auto;
  height: 100%;
  max-width: 1200px;
  padding-inline: 20px;

  ${up.xl} {
    padding-inline: 0;
  }
`

const Copy = styled.div`
  position: relative;
  z-index: 10;
  max-width: 600px;

  ${up.lg} {
    padding-top: clamp(132px, 19svh, 190px);
  }
`

const Eyebrow = styled(Motion)`
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: ${({ theme }) => theme.colors.orange};
`

const Title = styled(Motion)`
  margin-top: 16px;
  font-size: 32px;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.15;
  letter-spacing: 0;
  color: ${({ theme }) => theme.colors.navy};

  ${up.sm} {
    font-size: 40px;
  }
  ${up.lg} {
    font-size: 44px;
  }
`

const Desc = styled(Motion)`
  margin-top: 24px;
  max-width: 540px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.navy};

  ${up.lg} {
    font-size: 18px;
  }
`

const Buttons = styled(Motion)`
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`

const Visual = styled.div`
  position: relative;
  margin-inline: auto;
  margin-top: 48px;
  aspect-ratio: 667 / 528;
  width: 100%;
  max-width: 667px;

  ${up.lg} {
    position: absolute;
    left: 564px;
    top: clamp(112px, 15svh, 150px);
    margin-top: 0;
    width: min(667px, calc((100svh - 225px) * 1.263));
  }
`

const Abs = styled.div`
  position: absolute;
`

const BlobImg = styled(HeroBlob)`
  height: auto;
  width: 100%;
  animation: float 10s ease-in-out infinite;
`

const Photo = styled.img`
  height: auto;
  width: 100%;
`

const IconBadge = styled.div`
  display: grid;
  aspect-ratio: 1 / 1;
  width: 100%;
  place-items: center;
  border-radius: 9999px;
  background-color: #fff;
  padding: 20%;
  box-shadow: ${({ theme }) => theme.shadows.badge};
  ${anim.float}
`

const Pencil = styled(ColorIcon)`
  animation: float 5s ease-in-out infinite;
`

const StatCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 18px;
  background-color: #fff;
  padding: 18px 12px 20px;
  box-shadow: 0 16px 36px rgb(14 17 104 / 0.2);
  ${anim.floatSlow}
`

const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

const Avatars = styled.div`
  display: none;

  ${up.sm} {
    display: flex;
  }

  img {
    height: 32px;
    width: 32px;
    border-radius: 9999px;
    border: 2px solid #ffad44;
    background-color: ${({ theme }) => theme.colors.lavender200};
    object-fit: cover;
    object-position: top;

    ${up.sm} {
      height: 40px;
      width: 40px;
    }
  }
  img + img {
    margin-left: -10px;
  }
`

const StatValue = styled.p`
  font-size: 20px;
  line-height: 1.4;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: ${({ theme }) => theme.colors.indigo};

  ${up.sm} {
    font-size: 24px;
    line-height: ${2 / 1.5};
  }
`

const StatLabel = styled.p`
  margin-top: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${({ theme }) => theme.colors.indigo};

  ${up.sm} {
    font-size: 13px;
  }
`

export default function HeroSection() {
  const { l } = useLocalized()
  const ref = useRef(null)
  const blobRef = useParallax(ref, { offset: ['start start', 'end start'], from: 0, to: 60 })
  const photoRef = useParallax(ref, { offset: ['start start', 'end start'], from: 0, to: -40 })

  return (
    <Section ref={ref}>
      <Inner>
        <Copy>
          <Eyebrow tag="p" {...enter(0.1)}>
            {l(HERO.eyebrow)}
          </Eyebrow>
          <Title tag="h1" {...enter(0.2)}>
            {l(HERO.title)}
            <Accent>{l(HERO.titleAccent)}</Accent>
          </Title>
          <Desc tag="p" {...enter(0.3)}>
            {l(HERO.desc)}
          </Desc>
          <Buttons {...enter(0.4)}>
            <OrangeLink href="#daftar">{l(HERO.primary)}</OrangeLink>
            <OutlineNavyLink href="#kontak">{l(HERO.secondary)}</OutlineNavyLink>
          </Buttons>
        </Copy>

        <Visual>
          <div
            ref={blobRef}
            style={{
              position: 'absolute',
              left: pct(27, 667),
              top: pct(92, 528),
              width: pct(628, 667)
            }}
          >
            <Motion
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
            >
              <BlobImg uid="hero" className="motion-safe-anim" />
            </Motion>
          </div>

          <Abs ref={photoRef} style={{ left: 0, top: 0, width: pct(658, 667) }}>
            <Motion
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: EASE }}
            >
              <Photo
                src="/images/hero-siswa-v2.webp"
                alt={l(HERO.imageAlt)}
                width={1320}
                height={1039}
                fetchpriority="high"
              />
            </Motion>
          </Abs>

          <Motion
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{
              position: 'absolute',
              left: pct(20, 667),
              top: pct(36, 528),
              width: pct(96, 667)
            }}
          >
            <DotsDecor
              uid="hero-dots"
              className="motion-safe-anim"
              style={{ height: 'auto', width: '100%', animation: 'float 9s ease-in-out infinite' }}
            />
          </Motion>

          <Motion
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.9 }}
            style={{
              position: 'absolute',
              left: pct(390, 667),
              top: pct(55, 528),
              width: pct(76, 667)
            }}
          >
            <IconBadge className="motion-safe-anim">
              <ColorIcon name="modul" tile={false} size="100%" />
            </IconBadge>
          </Motion>

          <Motion
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            style={{
              position: 'absolute',
              left: pct(598, 667),
              top: pct(127, 528),
              width: pct(60, 667)
            }}
          >
            <PlusDecor uid="hero-plus" style={{ height: 'auto', width: '100%' }} />
          </Motion>

          <Motion
            initial={{ opacity: 0, x: -30, rotate: -30 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 1.05 }}
            style={{
              position: 'absolute',
              left: pct(23, 667),
              top: pct(408, 528),
              width: pct(76, 667)
            }}
          >
            <Pencil
              name="pencil"
              tile={false}
              size="100%"
              className="motion-safe-anim"
              style={{ height: 'auto' }}
            />
          </Motion>

          <Motion
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
            style={{
              position: 'absolute',
              left: `min(${pct(387, 667)}, calc(100% - 260px))`,
              top: pct(420, 528),
              width: `max(${pct(280, 667)}, 260px)`
            }}
          >
            <StatCard className="motion-safe-anim">
              <StatRow>
                <Avatars>
                  {HERO.avatars.map((src) => (
                    <img key={src} src={src} alt="" width={40} height={40} />
                  ))}
                </Avatars>
                <StatValue>
                  <CountUp value={12000} format="thousands" suffix="+" duration={2} />
                </StatValue>
              </StatRow>
              <StatLabel>{l(HERO.badgeLabel)}</StatLabel>
            </StatCard>
          </Motion>
        </Visual>
      </Inner>
    </Section>
  )
}
