import styled from 'styled-components'

import { Reveal } from '@/components/motion'
import { Accent, anim, Eyebrow, SectionTitle } from '@/components/ui'
import { SCHOOLS } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  background-color: #fff;
  padding-bottom: 124px;
  padding-top: 72px;
`

const Head = styled(Reveal)`
  padding-inline: 20px;
  text-align: center;
`

const Title = styled(SectionTitle)`
  margin-inline: auto;
  margin-top: 8px;
  max-width: 947px;
`

const Viewport = styled.div`
  position: relative;
  margin-top: 24px;
  overflow: hidden;
  padding-block: 8px;
`

const Track = styled.div`
  display: flex;
  width: max-content;
  align-items: center;
  ${anim.marquee}
`

const Logo = styled.div`
  display: flex;
  height: 72px;
  flex-shrink: 0;
  align-items: center;
  padding-inline: 40px;

  img {
    height: 72px;
    width: auto;
    object-fit: contain;
    transition-property:
      color, background-color, border-color, opacity, box-shadow, transform, translate, scale,
      rotate, filter;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 0.3s;
  }

  ${hover} {
    &:hover img {
      translate: 0 -4px;
      scale: 1.1;
    }
  }
`

const Fade = styled.div`
  pointer-events: none;
  position: absolute;
  top: 0;
  bottom: 0;
  width: 64px;
  ${({ $side }) => `${$side}: 0;`}
  background-image: linear-gradient(${({ $side }) => ($side === 'left' ? 'to right' : 'to left')}, #fff, rgb(255 255 255 / 0));

  ${up.sm} {
    width: 160px;
  }
`

export default function SchoolsSection() {
  const { l } = useLocalized()
  const logos = [...SCHOOLS.logos, ...SCHOOLS.logos]

  return (
    <Section>
      <Head>
        <Eyebrow>{l(SCHOOLS.eyebrow)}</Eyebrow>
        <Title>
          {l(SCHOOLS.title)}
          <Accent>{l(SCHOOLS.titleAccent)}</Accent>
        </Title>
      </Head>
      <Viewport className="marquee-pause">
        <Track className="marquee-track" style={{ '--marquee-duration': '32s' }}>
          {logos.map((logo, i) => (
            <Logo key={`${logo.name}-${i}`} title={logo.name}>
              <img
                src={logo.src}
                alt={i < SCHOOLS.logos.length ? logo.name : ''}
                width={logo.w}
                height={logo.h}
                loading="lazy"
              />
            </Logo>
          ))}
        </Track>
        <Fade $side="left" />
        <Fade $side="right" />
      </Viewport>
    </Section>
  )
}
