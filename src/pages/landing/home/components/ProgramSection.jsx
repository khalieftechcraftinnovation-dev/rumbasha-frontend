import { useRef, useState } from 'react'
import styled from 'styled-components'

import { DotsDecor, PlusDecor, ProgramBlob, ZigDecor } from '@/components/icons'
import { EASE, Motion, Presence, Reveal } from '@/components/motion'
import { Accent, anim, OrangeLink, SectionTitle } from '@/components/ui'
import { PROGRAM } from '@/content/home'
import useActivePill from '@/hooks/useActivePill'
import useLocalized from '@/hooks/useLocalized'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  position: relative;
  scroll-margin-top: 112px;
  padding-inline: 20px;
  padding-bottom: 85px;
`

const Head = styled(Reveal)`
  text-align: center;

  p {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.5;
    color: color-mix(in oklab, ${({ theme }) => theme.colors.navy} 80%, transparent);
  }
`

const Body = styled.div`
  position: relative;
  margin-inline: auto;
  max-width: 1200px;
`

const Zig = styled(ZigDecor)`
  position: absolute;
  left: 65px;
  top: 41px;
  display: none;
  width: 129px;
  ${anim.floatSlow}
  ${up.lg} {
    display: block;
  }
`

const Dots = styled(DotsDecor)`
  position: absolute;
  right: -12px;
  top: 33px;
  display: none;
  width: 96px;
  ${anim.float}
  ${up.lg} {
    display: block;
  }
`

const Plus = styled(PlusDecor)`
  position: absolute;
  left: -80px;
  top: 377px;
  display: none;
  width: 60px;
  ${up.xl} {
    display: block;
  }
`

const TabsWrap = styled(Reveal)`
  display: flex;
  justify-content: center;
  padding-top: 26px;
`

const TabList = styled.div`
  position: relative;
  display: flex;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.lavender200};
  padding: 5px;
`

const PillBg = styled.span`
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 0;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgb(14 17 104 / 0.1);
  transition:
    translate 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`

const Tab = styled.button`
  position: relative;
  height: 44px;
  border-radius: 8px;
  padding-inline: 20px;
  font-family: ${({ theme }) => theme.fonts.tight};
  font-size: 16px;
  line-height: 1.5;
  font-weight: 600;
  transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${({ $active, theme }) => ($active ? theme.colors.navy : `color-mix(in oklab, ${theme.colors.navy} 70%, transparent)`)};

  ${hover} {
    &:hover {
      color: ${({ theme }) => theme.colors.navy};
    }
  }

  span {
    position: relative;
  }
`

const CardWrap = styled(Reveal)`
  margin-top: 38px;
`

const Card = styled.div`
  position: relative;
  min-height: 360px;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid #d0d3f1;
  background-color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.card};
`

// Gradasi bawah: warna "wash" yang bertransisi halus antar tab
const Wash = styled.div`
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 120px;
  background-color: ${({ $color }) => $color};
  -webkit-mask-image: linear-gradient(180deg, transparent, #000);
  mask-image: linear-gradient(180deg, transparent, #000);
  transition: background-color 0.6s cubic-bezier(0, 0, 0.58, 1);
`

const Visual = styled.div`
  position: relative;
  height: 300px;

  ${up.md} {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    height: auto;
    width: 466px;
  }
`

const Fill = styled(Motion)`
  position: absolute;
  inset: 0;
`

const Blob = styled(ProgramBlob)`
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
`

const PhotoImg = styled.img`
  height: auto;
  width: 100%;
  filter: drop-shadow(0 12px 24px rgb(14 17 104 / 0.18));
`

const Text = styled.div`
  position: relative;
  padding: 32px 24px 40px;

  ${up.md} {
    max-width: 640px;
    padding: 47px 56px;
  }
`

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fonts.tight};
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.navy};
`

const Desc = styled.p`
  margin-top: 17px;
  max-width: 520px;
  font-family: ${({ theme }) => theme.fonts.tight};
  font-size: 16px;
  line-height: 1.6;
  color: color-mix(in oklab, ${({ theme }) => theme.colors.navy} 85%, transparent);
`

const Chips = styled.ul`
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

const Chip = styled(Motion)`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.chip};
  padding: 7px 14px;
  font-family: ${({ theme }) => theme.fonts.tight};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.navy};
`

const Cta = styled(OrangeLink)`
  margin-top: 32px;
`

export default function ProgramSection() {
  const { l } = useLocalized()
  const [activeId, setActiveId] = useState(PROGRAM.items[0].id)
  const item = PROGRAM.items.find((p) => p.id === activeId) ?? PROGRAM.items[0]
  const listRef = useRef(null)
  const pill = useActivePill(listRef, activeId)

  return (
    <Section id="program">
      <Head>
        <SectionTitle>
          {l(PROGRAM.title)}
          <Accent>Rumbasha</Accent>
        </SectionTitle>
        <p>{l(PROGRAM.sub)}</p>
      </Head>

      <Body>
        <Zig uid="program-zig" className="motion-safe-anim" />
        <Dots uid="program-dots" className="motion-safe-anim" />
        <Plus uid="program-plus" />

        <TabsWrap delay={0.1}>
          <TabList ref={listRef} role="tablist" aria-label={l(PROGRAM.tablist)}>
            {pill && <PillBg style={{ translate: `${pill.x}px 0`, width: pill.w }} />}
            {PROGRAM.items.map((p) => (
              <Tab
                key={p.id}
                data-tab={p.id}
                role="tab"
                type="button"
                aria-selected={p.id === activeId}
                $active={p.id === activeId}
                onClick={() => setActiveId(p.id)}
              >
                <span>{l(p.tab)}</span>
              </Tab>
            ))}
          </TabList>
        </TabsWrap>

        <CardWrap delay={0.15}>
          <Card>
            <Wash aria-hidden $color={item.wash} />
            <Visual>
              <Presence mode="popLayout" initial={false}>
                <Fill
                  key={item.id}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Blob uid={`program-blob-${item.id}`} palette={item.palette} />
                  <Motion
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                    style={{ position: 'absolute', ...item.photo.pos }}
                  >
                    <PhotoImg
                      src={item.photo.src}
                      alt={l(item.photo.alt)}
                      width={item.photo.width}
                      height={item.photo.height}
                    />
                  </Motion>
                </Fill>
              </Presence>
            </Visual>

            <Text>
              <Presence mode="wait" initial={false}>
                <Motion
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <Title>{l(item.title)}</Title>
                  <Desc>{l(item.description)}</Desc>
                  <Chips>
                    {item.chips.map((chip, i) => (
                      <Chip
                        key={chip.id}
                        tag="li"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + 0.07 * i }}
                      >
                        {l(chip)}
                      </Chip>
                    ))}
                  </Chips>
                </Motion>
              </Presence>
              <Cta href="#daftar">{l({ id: 'Daftar Sekarang', en: 'Register Now' })}</Cta>
            </Text>
          </Card>
        </CardWrap>
      </Body>
    </Section>
  )
}
