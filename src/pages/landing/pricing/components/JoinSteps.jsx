import styled from 'styled-components'

import { Reveal, RevealGroup, RevealItem } from '@/components/motion'
import { SectionTitle } from '@/components/ui'
import { JOIN_STEPS, PRICING_UI } from '@/content/pricing'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Section = styled.section`
  background-color: ${({ theme }) => theme.colors.lavender};
  padding: 96px 20px;
`

const Inner = styled.div`
  margin-inline: auto;
  max-width: 1200px;
`

const Head = styled(Reveal)`
  text-align: center;

  p {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

// h2 tanpa leading-* di aslinya -> line-height mewarisi 1.5
export const PlainTitle = styled(SectionTitle)`
  line-height: 1.5;
`
const Title = PlainTitle

const Grid = styled(RevealGroup)`
  margin-top: 48px;
  display: grid;
  gap: 28px;

  ${up.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

const Step = styled(RevealItem)`
  border-radius: 20px;
  background-color: #fff;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -4px;
      box-shadow: ${({ theme }) => theme.shadows.float};
    }
  }

  & > p {
    margin-top: 20px;
    font-size: 14px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
  }
`

const StepHead = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  span {
    display: grid;
    height: 40px;
    width: 40px;
    place-items: center;
    border-radius: 9999px;
    font-size: 16px;
    line-height: 1.5;
    font-weight: 700;
    color: #fff;
  }
  h3 {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
`

export default function JoinSteps() {
  const { l } = useLocalized()
  return (
    <Section>
      <Inner>
        <Head>
          <Title>{l(PRICING_UI.joinTitle)}</Title>
          <p>{l(PRICING_UI.joinIntro)}</p>
        </Head>
        <Grid>
          {JOIN_STEPS.map((s, i) => (
            <Step key={s.title.id}>
              <StepHead>
                <span style={{ backgroundColor: i === 2 ? '#f78433' : '#3f4197' }}>{i + 1}</span>
                <h3>{l(s.title)}</h3>
              </StepHead>
              <p>{l(s.body)}</p>
            </Step>
          ))}
        </Grid>
      </Inner>
    </Section>
  )
}
