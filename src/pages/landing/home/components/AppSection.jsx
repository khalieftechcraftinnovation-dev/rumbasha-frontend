import { useRef } from 'react'
import styled from 'styled-components'

import ColorIcon from '@/components/icons/ColorIcon'
import { EASE, Motion, Reveal, RevealGroup, RevealItem, useParallax } from '@/components/motion'
import { Accent, anim, Eyebrow, OrangeLink, SectionTitle } from '@/components/ui'
import { APP } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { down, hover, up } from '@/styles/theme'

const Section = styled.section`
  position: relative;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.lavender};

  ${up.lg} {
    height: 640px;
  }
`

const Inner = styled.div`
  margin-inline: auto;
  display: grid;
  max-width: 1200px;
  gap: 40px;
  padding-inline: 20px;
  padding-top: 72px;

  ${up.lg} {
    display: block;
  }
  ${up.xl} {
    padding-inline: 0;
  }
`

const Copy = styled.div`
  position: relative;
  z-index: 10;
  max-width: 560px;
`

const Title = styled(SectionTitle)`
  margin-top: 11px;
  max-width: 520px;
`

const Desc = styled.p`
  margin-top: 20px;
  max-width: 500px;
  font-size: 16px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};
`

const Features = styled(RevealGroup)`
  margin-top: 36px;
  display: grid;
  column-gap: 0;
  row-gap: 24px;

  ${up.sm} {
    grid-template-columns: 270px 280px;
  }
`

const FeatureIcon = styled.span`
  display: grid;
  height: 52px;
  width: 52px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 14px;
  background-color: #fff;
  box-shadow: 0 6px 16px rgb(14 17 104 / 0.06);
  ${transition}
`

const Feature = styled(RevealItem)`
  display: flex;
  align-items: center;
  gap: 14px;

  ${hover} {
    &:hover ${FeatureIcon} {
      translate: 0 -4px;
      box-shadow: ${({ theme }) => theme.shadows.float};
    }
  }

  strong {
    display: block;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.navy};
  }
  small {
    display: block;
    font-size: 14px;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.muted};
  }
`

const CtaWrap = styled(Reveal)`
  margin-top: 36px;

  p {
    margin-top: 16px;
    font-size: 14px;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.muted};
  }
`

const Visual = styled.div`
  position: relative;
  height: 560px;

  ${up.lg} {
    position: absolute;
    left: calc(50% - 600px);
    top: 0;
    height: 640px;
    width: 1240px;
  }
`

const VisualInner = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  height: 100%;
  width: 630px;
  translate: -50% 0;

  ${up.lg} {
    left: 640px;
    width: 620px;
    translate: none;
  }
`

const BigCircle = styled(Motion)`
  position: absolute;
  left: 40px;
  top: 70px;
  height: 540px;
  width: 540px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #3f4197, #0e1168);
`

const OrangeCircle = styled.div`
  position: absolute;
  left: 460px;
  top: 440px;
  height: 140px;
  width: 140px;
  border-radius: 9999px;
  background-color: color-mix(in oklab, ${({ theme }) => theme.colors.orange} 90%, transparent);
  ${anim.floatSlow}
`

const SoftCircle = styled.div`
  position: absolute;
  left: 0;
  top: 60px;
  height: 90px;
  width: 90px;
  border-radius: 9999px;
  background-color: rgb(63 65 151 / 0.08);
`

const Layer = styled.div`
  position: absolute;
  inset: 0;
`

const PhoneFrame = styled.div`
  position: absolute;
  border-radius: 48px;
  background-color: #12132b;
  padding: 12px;
  box-shadow: 0 24px 48px rgb(14 17 104 / 0.28);
`

const Screen = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  overflow: hidden;
  border-radius: 38px;
  background-color: #fff;
`

const Notch = styled.div`
  position: absolute;
  left: 50%;
  top: 10px;
  z-index: 10;
  translate: -50% 0;
  border-radius: 20px;
  background-color: #12132b;
`

const Scroller = styled.div`
  position: absolute;
  inset-inline: 0;
  top: 0;
  ${anim.appScroll}

  img {
    width: 100%;
  }
`

const FloatCard = styled.div`
  display: flex;
  height: 64px;
  align-items: center;
  gap: 10px;
  border-radius: 16px;
  background-color: #fff;
  padding-left: 12px;
  box-shadow: ${({ theme }) => theme.shadows.float};
  ${({ $slow }) => ($slow ? anim.floatSlow : anim.float)}

  & > span:first-child {
    display: grid;
    height: 40px;
    width: 40px;
    place-items: center;
    border-radius: 12px;
    background-color: #fff6db;
  }
  strong {
    display: block;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.navy};
  }
  small {
    display: block;
    font-size: 12px;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.muted};
  }
`

const DailyPos = styled(Motion)`
  position: absolute;
  left: -60px;
  top: 452px;
  ${down.lg} {
    left: 0;
  }
`

const RankPos = styled(Motion)`
  position: absolute;
  left: 386px;
  top: 84px;
  ${down.lg} {
    left: auto;
    right: 0;
  }
`

export default function AppSection() {
  const { l } = useLocalized()
  const ref = useRef(null)
  const backRef = useParallax(ref, { offset: ['start end', 'end start'], from: 80, to: -40 })
  const frontRef = useParallax(ref, { offset: ['start end', 'end start'], from: 40, to: -20 })

  return (
    <Section ref={ref}>
      <Inner>
        <Copy>
          <Reveal>
            <Eyebrow>{l(APP.eyebrow)}</Eyebrow>
            <Title>
              {l(APP.title)}
              <Accent>{l(APP.titleAccent)}</Accent>
            </Title>
            <Desc>{l(APP.desc)}</Desc>
          </Reveal>

          <Features stagger={0.08}>
            {APP.features.map((f) => (
              <Feature key={f.icon}>
                <FeatureIcon>
                  <ColorIcon name={f.icon} tile={false} size={32} />
                </FeatureIcon>
                <span>
                  <strong>{l(f.title)}</strong>
                  <small>{l(f.body)}</small>
                </span>
              </Feature>
            ))}
          </Features>

          <CtaWrap delay={0.2}>
            <OrangeLink href="#daftar">{l(APP.cta)}</OrangeLink>
            <p>{l(APP.note)}</p>
          </CtaWrap>
        </Copy>

        <Visual>
          <VisualInner>
            <BigCircle
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE }}
            />
            <OrangeCircle className="motion-safe-anim" />
            <SoftCircle />

            <Layer ref={backRef}>
              <PhoneFrame style={{ left: 300, top: 150, height: 570, width: 270 }}>
                <Screen>
                  <div
                    style={{
                      position: 'absolute',
                      insetInline: 0,
                      top: 0,
                      zIndex: 10,
                      height: 40,
                      background: '#fff'
                    }}
                  />
                  <Notch style={{ height: 20, width: 71 }} />
                  <img
                    src="/images/app-siswa-beranda-v3.webp"
                    alt=""
                    width={246}
                    height={1588}
                    style={{ position: 'absolute', left: 0, top: -754, width: '100%' }}
                    loading="lazy"
                  />
                </Screen>
              </PhoneFrame>
            </Layer>

            <Layer ref={frontRef}>
              <PhoneFrame style={{ left: 80, top: 64, height: 660, width: 314 }}>
                <Screen>
                  <Notch style={{ height: 24, width: 84 }} />
                  <Scroller className="motion-safe-anim">
                    <img
                      src="/images/app-siswa-beranda-v3.webp"
                      alt={l(APP.screenAlt)}
                      width={290}
                      height={1873}
                      loading="lazy"
                    />
                  </Scroller>
                </Screen>
              </PhoneFrame>
            </Layer>

            <DailyPos
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <FloatCard className="motion-safe-anim" style={{ width: 216 }}>
                <span>
                  <ColorIcon name="daily" tile={false} size={28} />
                </span>
                <span>
                  <strong>{l(APP.dailyTitle)}</strong>
                  <small>{l(APP.dailySub)}</small>
                </span>
              </FloatCard>
            </DailyPos>

            <RankPos
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <FloatCard className="motion-safe-anim" $slow style={{ width: 184 }}>
                <span>
                  <ColorIcon name="trophy" tile={false} size={28} />
                </span>
                <span>
                  <strong>{l(APP.rankTitle)}</strong>
                  <small>{l(APP.rankSub)}</small>
                </span>
              </FloatCard>
            </RankPos>
          </VisualInner>
        </Visual>
      </Inner>
    </Section>
  )
}
