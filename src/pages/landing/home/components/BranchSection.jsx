import { useState } from 'react'
import styled from 'styled-components'

import { Reveal } from '@/components/motion'
import { SectionTitle } from '@/components/ui'
import { BRANCHES } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  scroll-margin-top: 96px;
  padding-inline: 20px;
  padding-top: 120px;

  ${up.lg} {
    padding-top: 151px;
  }
`

const Body = styled(Reveal)`
  margin-inline: auto;
  margin-top: 40px;
  max-width: 1200px;
`

const Grid = styled.div`
  display: grid;
  gap: 24px;

  ${up.lg} {
    grid-template-columns: 400px 1fr;
  }
`

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${up.lg} {
    align-self: start;
  }

  li {
    display: flex;
  }
`

const BranchBtn = styled.button`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 16px;
  border-radius: 20px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.orange : theme.colors.lavender200)};
  background-color: #fff;
  padding: 16px;
  text-align: left;
  box-shadow: ${({ $active, theme }) => ($active ? `0 0 0 1px ${theme.colors.orange}, ` : '')}${({ theme }) => theme.shadows.card};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -2px;
    }
  }

  img {
    height: 72px;
    width: 72px;
    flex-shrink: 0;
    border-radius: 12px;
    object-fit: cover;
  }
  strong {
    display: block;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.navy};
  }
  small {
    margin-top: 2px;
    display: block;
    font-size: 14px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

const Map = styled.iframe`
  display: block;
  height: 360px;
  width: 100%;
  border-radius: 24px;
  border: 1px solid ${({ theme }) => theme.colors.lavender200};
  box-shadow: ${({ theme }) => theme.shadows.card};

  ${up.lg} {
    height: 480px;
  }
`

export default function BranchSection() {
  const { l } = useLocalized()
  const [active, setActive] = useState(0)
  const branch = BRANCHES.items[active]
  const src = `https://www.google.com/maps?q=${encodeURIComponent(branch.query)}&z=15&hl=id&output=embed`

  return (
    <Section id="cabang">
      <Reveal style={{ textAlign: 'center' }}>
        <SectionTitle>{l(BRANCHES.title)}</SectionTitle>
      </Reveal>
      <Body delay={0.1}>
        <Grid>
          <List>
            {BRANCHES.items.map((b, i) => (
              <li key={b.name}>
                <BranchBtn
                  type="button"
                  aria-pressed={i === active}
                  $active={i === active}
                  onClick={() => setActive(i)}
                >
                  <img src={b.photo} alt="" width={144} height={144} loading="lazy" />
                  <span>
                    <strong>{b.name}</strong>
                    <small>{b.address}</small>
                  </span>
                </BranchBtn>
              </li>
            ))}
          </List>
          <Map
            key={branch.name}
            src={src}
            title={`${l(BRANCHES.mapTitle)} ${branch.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Grid>
      </Body>
    </Section>
  )
}
