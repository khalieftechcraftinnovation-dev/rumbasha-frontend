import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { ZigDecor } from '@/components/icons'
import ColorIcon from '@/components/icons/ColorIcon'
import { EASE, Motion, Reveal } from '@/components/motion'
import { anim, Eyebrow, SectionTitle } from '@/components/ui'
import { CTA } from '@/content/common'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  padding-inline: 20px;
  padding-top: 120px;

  ${up.lg} {
    padding-top: 151px;
  }
`

const Wrap = styled(Reveal)`
  position: relative;
  margin-inline: auto;
  max-width: 1200px;
`

const Box = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 32px;
  background: linear-gradient(135deg, #3f4197, #0e1168);
  padding: 48px 24px;

  ${up.sm} {
    padding: 56px 64px 54px;
  }
  ${up.lg} {
    height: 380px;
  }
`

const Halo = styled.div`
  position: absolute;
  top: -120px;
  left: 68%;
  height: 420px;
  width: 420px;
  border-radius: 9999px;
  background-color: rgb(255 255 255 / 0.06);
  animation: float 12s ease-in-out infinite;
`

const OrangeBall = styled(Motion)`
  position: absolute;
  left: 76%;
  top: 180px;
  height: 300px;
  width: 300px;
  border-radius: 9999px;
  background-color: color-mix(in oklab, ${({ theme }) => theme.colors.orange} 90%, transparent);
`

const Zig = styled(ZigDecor)`
  position: absolute;
  left: 668px;
  top: 116px;
  display: none;
  width: 129px;
  ${anim.float}
  ${up.lg} {
    display: block;
  }
`

const Square = styled.svg`
  position: absolute;
  left: 1097px;
  top: 86px;
  display: none;
  width: 33px;
  ${anim.spinSlow}
  ${up.lg} {
    display: block;
  }
`

const Copy = styled.div`
  position: relative;
  max-width: 620px;
`

const Title = styled(SectionTitle)`
  margin-top: 13px;
`

const Desc = styled.p`
  margin-top: 12px;
  max-width: 560px;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.333;
  color: ${({ theme }) => theme.colors.soft};

  ${up.sm} {
    font-size: 24px;
  }
`

const Buttons = styled.div`
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  a {
    display: inline-flex;
    height: 52px;
    align-items: center;
    border-radius: 12px;
    padding-inline: 24px;
    font-size: 16px;
    line-height: 1.5;
    font-weight: 600;
    ${transition}
  }
  a:first-child {
    background-color: ${({ theme }) => theme.colors.orange};
    color: #fff;
    box-shadow: ${({ theme }) => theme.shadows.cta};
  }
  a:last-child {
    background-color: #fff;
    color: ${({ theme }) => theme.colors.navy};
  }

  ${hover} {
    a:hover {
      translate: 0 -2px;
    }
    a:first-child:hover {
      background-color: ${({ theme }) => theme.colors.orangeHover};
    }
    a:last-child:hover {
      background-color: ${({ theme }) => theme.colors.lavender};
    }
  }
`

const Girl = styled(Motion)`
  pointer-events: none;
  position: absolute;
  top: -30px;
  right: 0;
  display: none;
  width: 457px;
  overflow: hidden;
  border-bottom-right-radius: 32px;

  img {
    height: auto;
    width: 100%;
  }

  ${up.lg} {
    display: block;
  }
`

const QuotaPos = styled(Motion)`
  position: absolute;
  left: 677px;
  top: 229px;
  display: none;

  ${up.lg} {
    display: block;
  }
`

const Quota = styled.div`
  width: 190px;
  border-radius: 16px;
  background-color: #fff;
  padding: 12px 10px;
  text-align: center;
  box-shadow: 0 10px 24px rgb(14 17 104 / 0.2);
  ${anim.float}

  p:first-child {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
  p:last-child {
    margin-top: 4px;
    white-space: nowrap;
    font-size: 12px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted2};
  }
`

export default function CtaBanner() {
  const { l } = useLocalized()
  return (
    <Section>
      <Wrap y={40}>
        <Box>
          <Halo aria-hidden className="motion-safe-anim" />
          <OrangeBall
            aria-hidden
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
          />
          <Zig uid="cta-zig" className="motion-safe-anim" />
          <Square viewBox="0 0 33 33" aria-hidden className="motion-safe-anim">
            <rect
              x="3"
              y="3"
              width="27"
              height="27"
              rx="4"
              fill="#ffd1db"
              opacity="0.2"
              transform="rotate(25 16.5 16.5)"
            />
          </Square>
          <Copy>
            <Eyebrow $color="#fdbd91">{l(CTA.eyebrow)}</Eyebrow>
            <Title $color="#fff">{l(CTA.title)}</Title>
            <Desc>{l(CTA.desc)}</Desc>
            <Buttons>
              <Link to="/#daftar">{l(CTA.primary)}</Link>
              <a href="#kontak">{l(CTA.secondary)}</a>
            </Buttons>
          </Copy>
        </Box>

        <Girl
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <img
            src="/images/cta-siswi.webp"
            alt={l(CTA.imageAlt)}
            width={457}
            height={410}
            loading="lazy"
          />
        </Girl>

        <QuotaPos
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.6 }}
        >
          <Quota className="motion-safe-anim">
            <p>
              <ColorIcon name="flame" tile={false} size={20} /> {l(CTA.quotaTitle)}
            </p>
            <p>{l(CTA.quotaDesc)}</p>
          </Quota>
        </QuotaPos>
      </Wrap>
    </Section>
  )
}
