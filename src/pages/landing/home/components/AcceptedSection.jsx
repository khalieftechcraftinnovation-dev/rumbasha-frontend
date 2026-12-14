import { Fragment } from 'react'
import styled from 'styled-components'

import { RingDecor } from '@/components/icons'
import ColorIcon from '@/components/icons/ColorIcon'
import { CountUp, Reveal } from '@/components/motion'
import { anim, Eyebrow, SectionTitle } from '@/components/ui'
import { ACCEPTED } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  position: relative;
  scroll-margin-top: 112px;
  padding-bottom: 104px;
`

const Ring = styled(RingDecor)`
  pointer-events: none;
  position: absolute;
  left: -23px;
  top: 143px;
  display: none;
  width: 208px;
  rotate: 6deg;
  opacity: 0.2;
  ${anim.floatSlow}
  ${up.lg} {
    display: block;
  }
`

const Container = styled.div`
  margin-inline: auto;
  max-width: 1200px;
  padding-inline: 20px;
  ${up.xl} {
    padding-inline: 0;
  }
`

const Head = styled(Reveal)`
  display: grid;
  gap: 24px;

  ${up.lg} {
    grid-template-columns: 620px 1fr;
    gap: 120px;
  }
`

const Title = styled(SectionTitle)`
  margin-top: 11px;
`

const Note = styled.p`
  max-width: 460px;
  font-size: 16px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};

  ${up.lg} {
    padding-top: 36px;
  }
`

const Stats = styled.div`
  margin-top: 60px;
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 32px;

  ${up.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  ${up.lg} {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24px;
  }
`

const Stat = styled(Reveal)`
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 16px;

  ${up.lg} {
    flex-shrink: 0;
  }
`

const StatIcon = styled.div`
  display: grid;
  height: 68px;
  width: 68px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 9999px;
  background-color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.badge};
`

const StatValue = styled.p`
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.03em;
  color: ${({ $accent, theme }) => ($accent ? theme.colors.orange : theme.colors.navy)};
`

const StatLabel = styled.p`
  margin-top: 4px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};
`

const Divider = styled.span`
  display: none;
  height: 80px;
  width: 1px;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.colors.lavender200};

  ${up.lg} {
    display: block;
  }
`

const Rows = styled(Reveal)`
  margin-top: 64px;

  & > :not(:last-child) {
    margin-bottom: 14px;
  }
`

const Viewport = styled.div`
  overflow: hidden;
`

const Track = styled.div`
  display: flex;
  width: max-content;
  ${({ $reverse }) => ($reverse ? anim.marqueeReverse : anim.marquee)}
  ${({ $reverse }) => $reverse && 'padding-left: 94px;'}
`

const CardSlot = styled.div`
  padding-right: 14px;
`

const AlumniCard = styled.div`
  display: flex;
  height: 81px;
  width: 246px;
  flex-shrink: 0;
  align-items: center;
  gap: 13px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklab, ${({ theme }) => theme.colors.line} 60%, transparent);
  background-color: #fcfcff;
  padding-left: 9px;
  ${transition}

  img {
    height: 65px;
    width: 65px;
    border-radius: 4px;
    object-fit: cover;
  }

  ${hover} {
    &:hover {
      translate: 0 -4px;
      border-color: ${({ theme }) => theme.colors.line};
      box-shadow: ${({ theme }) => theme.shadows.float};
    }
  }
`

const CardText = styled.div`
  min-width: 0;
  line-height: 1.5;

  p {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  p:nth-child(1) {
    font-size: 16px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
  p:nth-child(2) {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 500;
    color: color-mix(in oklab, ${({ theme }) => theme.colors.indigo} 70%, transparent);
  }
  p:nth-child(3) {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 500;
    color: color-mix(in oklab, ${({ theme }) => theme.colors.muted2} 70%, transparent);
  }
`

function MarqueeRow({ items, reverse }) {
  const doubled = [...items, ...items]
  return (
    <Viewport className="marquee-pause">
      <Track className="marquee-track" $reverse={reverse} style={{ '--marquee-duration': '45s' }}>
        {doubled.map((a, i) => (
          <CardSlot key={`${a.photo}-${i}`}>
            <AlumniCard>
              <img src={a.photo} alt={a.name} width={65} height={65} loading="lazy" />
              <CardText>
                <p>{a.name}</p>
                <p>{a.school}</p>
                <p>{a.branch}</p>
              </CardText>
            </AlumniCard>
          </CardSlot>
        ))}
      </Track>
    </Viewport>
  )
}

export default function AcceptedSection() {
  const { l, lang } = useLocalized()
  return (
    <Section id="alumni">
      <Ring uid="bukti-ring" className="motion-safe-anim" />
      <Container>
        <Head>
          <div>
            <Eyebrow>{l(ACCEPTED.eyebrow)}</Eyebrow>
            <Title>{l(ACCEPTED.title)}</Title>
          </div>
          <Note>{l(ACCEPTED.note)}</Note>
        </Head>

        <Stats>
          {ACCEPTED.stats.map((s, i) => (
            <Fragment key={s.icon}>
              {i > 0 && <Divider aria-hidden />}
              <Stat>
                <StatIcon>
                  <ColorIcon name={s.icon} tile={false} size={40} />
                </StatIcon>
                <div>
                  <StatValue $accent={s.accent}>
                    <CountUp
                      value={s.value}
                      format={s.format}
                      suffix={lang === 'en' && s.suffixEn ? s.suffixEn : s.suffix}
                    />
                  </StatValue>
                  <StatLabel>{l(s.label)}</StatLabel>
                </div>
              </Stat>
            </Fragment>
          ))}
        </Stats>
      </Container>

      <Rows delay={0.1}>
        <MarqueeRow items={ACCEPTED.row1} />
        <MarqueeRow items={ACCEPTED.row2} reverse />
      </Rows>
    </Section>
  )
}
