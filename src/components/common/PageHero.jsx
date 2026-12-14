import styled from 'styled-components'

import { Reveal } from '@/components/motion'
import { Eyebrow } from '@/components/ui'
import useLocalized from '@/hooks/useLocalized'
import { up } from '@/styles/theme'

import Breadcrumbs from './Breadcrumbs'

// Hero halaman dalam (gaya /alumni asli): latar lavender, breadcrumb, eyebrow + judul + deskripsi di tengah.
const Section = styled.section`
  background-color: ${({ theme }) => theme.colors.lavender};
  padding: 120px 20px 72px;
`

const Inner = styled.div`
  margin-inline: auto;
  max-width: 1200px;
`

const Intro = styled(Reveal)`
  margin-inline: auto;
  margin-top: 40px;
  max-width: 680px;
  text-align: center;

  h1 {
    margin-top: 11px;
    letter-spacing: 0.03em;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.36;
    color: ${({ theme }) => theme.colors.navy};

    ${up.sm} {
      font-size: 40px;
    }
  }
  h1 + p {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export default function PageHero({ crumbs, eyebrow, title, desc, children }) {
  const { l } = useLocalized()
  return (
    <Section>
      <Inner>
        <Breadcrumbs items={crumbs} />
        <Intro>
          {eyebrow && <Eyebrow>{l(eyebrow)}</Eyebrow>}
          <h1>{l(title)}</h1>
          {desc && <p>{l(desc)}</p>}
          {children}
        </Intro>
      </Inner>
    </Section>
  )
}
