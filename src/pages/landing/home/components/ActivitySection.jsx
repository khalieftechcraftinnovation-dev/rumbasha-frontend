import { useRef } from 'react'
import styled from 'styled-components'

import { Motion, Reveal, useParallax } from '@/components/motion'
import { Accent, SectionTitle } from '@/components/ui'
import { ACTIVITY } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'

const Section = styled.section`
  position: relative;
  scroll-margin-top: 112px;
  overflow: hidden;
  background: linear-gradient(180deg, #ffffff 0, #ffffff 229px, #f4f5ff 670px);
  padding-bottom: 60px;
`

const Head = styled(Reveal)`
  padding-inline: 20px;
  text-align: center;
`

const Stage = styled.div`
  position: relative;
  margin-top: 26px;
  height: 540px;
`

const Canvas = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  height: 540px;
  width: 1440px;
  translate: -50% 0;
`

const RowLayer = styled.div`
  position: absolute;
  inset: 0;
`

const Photo = styled(Motion)`
  position: absolute;
  cursor: pointer;
  overflow: hidden;
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadows.photo};
  background-color: ${({ $tint, theme }) => ($tint ? theme.colors.ring : '#fff')};

  img {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
`

function Row({ row, sectionRef, from, to, alt }) {
  const moveRef = useParallax(sectionRef, {
    offset: ['start end', 'end start'],
    from,
    to,
    axis: 'x'
  })
  return (
    <RowLayer ref={moveRef}>
      {ACTIVITY.photos
        .filter((p) => p.row === row)
        .map((p, i) => (
          <Photo
            key={p.src}
            $tint={p.tint}
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.rot }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 0, scale: 1.06, zIndex: 10, transition: { duration: 0.3 } }}
            style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
          >
            <img src={p.src} alt={alt} loading="lazy" sizes={`${p.w}px`} />
          </Photo>
        ))}
    </RowLayer>
  )
}

export default function ActivitySection() {
  const { l } = useLocalized()
  const ref = useRef(null)
  return (
    <Section id="fasilitas" ref={ref}>
      <Head>
        <SectionTitle>
          {l(ACTIVITY.title)}
          <Accent>Rumbasha</Accent>
        </SectionTitle>
      </Head>
      <Stage>
        <Canvas>
          <Row row={1} sectionRef={ref} from={60} to={-60} alt={l(ACTIVITY.alt)} />
          <Row row={2} sectionRef={ref} from={-60} to={60} alt={l(ACTIVITY.alt)} />
        </Canvas>
      </Stage>
    </Section>
  )
}
