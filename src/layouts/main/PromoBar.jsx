import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { UI } from '@/content/common'
import useLocalized from '@/hooks/useLocalized'
import { transition, transitionTransform } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Bar = styled.div`
  position: relative;
  z-index: 40;
  background-color: ${({ theme }) => theme.colors.navy};
  color: #fff;
`

const Inner = styled.div`
  margin-inline: auto;
  display: flex;
  min-height: 52px;
  max-width: 1200px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  column-gap: 12px;
  row-gap: 4px;
  padding: 8px 20px;
  text-align: center;
  font-size: 13px;

  ${up.sm} {
    font-size: 15px;
  }
`

const Title = styled.p`
  font-weight: 700;
  line-height: 1.7;
`

const Divider = styled.span`
  display: none;
  height: 14px;
  width: 1px;
  background-color: #8c8fc7;

  ${up.sm} {
    display: block;
  }
`

const Text = styled.p`
  font-weight: 500;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.soft};
`

const Arrow = styled.span`
  ${transitionTransform}
`

const Claim = styled(Link)`
  margin-left: 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.peach};
  text-decoration-line: underline;
  text-decoration-color: color-mix(in oklab, ${({ theme }) => theme.colors.peach} 50%, transparent);
  text-underline-offset: 4px;
  ${transition}

  ${hover} {
    &:hover {
      color: #fff;
      text-decoration-color: #fff;
    }
    &:hover ${Arrow} {
      translate: 2px 0;
    }
  }

  ${up.sm} {
    font-size: 15px;
  }
`

export default function PromoBar() {
  const { l } = useLocalized()
  return (
    <Bar>
      <Inner>
        <Title>{l(UI.promoTitle)}</Title>
        <Divider aria-hidden />
        <Text>{l(UI.promoText)}</Text>
        <Claim to="/#daftar">
          {l(UI.claimNow)}
          <Arrow aria-hidden>→</Arrow>
        </Claim>
      </Inner>
    </Bar>
  )
}
