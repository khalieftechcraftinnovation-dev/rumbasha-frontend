import { useState } from 'react'
import styled from 'styled-components'

import { PlusIcon, WhatsAppIcon } from '@/components/icons'
import { Collapse, Motion, Reveal, RevealGroup, RevealItem } from '@/components/motion'
import { Eyebrow, SectionTitle } from '@/components/ui'
import { FAQ_ITEMS, FAQ_UI, WA_URL } from '@/content/common'
import useLocalized from '@/hooks/useLocalized'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  scroll-margin-top: 112px;
  padding-inline: 20px;
  padding-top: ${({ $pt }) => $pt}px;
`

const Grid = styled.div`
  margin-inline: auto;
  display: grid;
  max-width: 1200px;
  gap: 40px;

  ${up.lg} {
    grid-template-columns: 440px 760px;
    gap: 0;
  }
`

const Title = styled(SectionTitle)`
  margin-top: 11px;
  max-width: 380px;
`

const Desc = styled.p`
  margin-top: 14px;
  max-width: 360px;
  font-size: 16px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};
`

const ChatBtn = styled.a`
  margin-top: 42px;
  display: inline-flex;
  height: 52px;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.whatsapp};
  padding-inline: 24px;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 600;
  color: #fff;
  transition-property: color, background-color, box-shadow, transform, translate;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 0.15s;

  svg {
    height: 24px;
    width: 24px;
  }

  ${hover} {
    &:hover {
      translate: 0 -2px;
      background-color: ${({ theme }) => theme.colors.whatsappHover};
    }
  }
`

const List = styled(RevealGroup)`
  & > :not(:last-child) {
    margin-bottom: 12px;
  }
`

const Item = styled.div`
  border-radius: 18px;
  background-color: #fff;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: ${({ $open, theme }) => ($open ? `1.5px solid ${theme.colors.indigo}` : `1px solid ${theme.colors.line}`)};
  box-shadow: ${({ $open }) => ($open ? '0 10px 30px rgb(63 65 151 / 0.12)' : 'none')};

  ${hover} {
    &:hover {
      border-color: ${({ $open, theme }) => ($open ? theme.colors.indigo : theme.colors.lineStrong)};
    }
  }
`

const Question = styled.button`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 32px;
  text-align: left;

  span:first-child {
    font-size: 18px;
    font-weight: 500;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.navy};
  }
`

const Icon = styled(Motion)`
  display: grid;
  height: 32px;
  width: 32px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 9999px;

  svg {
    height: 16px;
    width: 16px;
  }
`

const Answer = styled.p`
  max-width: 640px;
  padding: 0 32px 24px;
  font-size: 16px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};
`

/**
 * FAQ accordion. Default memakai FAQ beranda; halaman lain bisa mengirim items/title/paddingTop sendiri.
 */
export default function FaqSection({ items = FAQ_ITEMS, title = FAQ_UI.title, paddingTop = 119 }) {
  const { l } = useLocalized()
  const [open, setOpen] = useState(0)

  return (
    <Section id="faq" $pt={paddingTop}>
      <Grid>
        <Reveal>
          <Eyebrow>{l(FAQ_UI.eyebrow)}</Eyebrow>
          <Title>{l(title)}</Title>
          <Desc>{l(FAQ_UI.desc)}</Desc>
          <ChatBtn href={WA_URL} target="_blank" rel="noreferrer">
            Chat Admin <WhatsAppIcon />
          </ChatBtn>
        </Reveal>

        <List stagger={0.07}>
          {items.map((item, i) => {
            const isOpen = open === i
            return (
              <RevealItem key={item.q.id} y={16}>
                <Item $open={isOpen}>
                  <Question
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{l(item.q)}</span>
                    <Icon
                      tag="span"
                      animate={{
                        rotate: isOpen ? 135 : 0,
                        backgroundColor: isOpen ? '#3f4197' : '#f4f5ff',
                        color: isOpen ? '#ffffff' : '#3f4197'
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <PlusIcon />
                    </Icon>
                  </Question>
                  <Collapse open={isOpen}>
                    <Answer>{l(item.a)}</Answer>
                  </Collapse>
                </Item>
              </RevealItem>
            )
          })}
        </List>
      </Grid>
    </Section>
  )
}
