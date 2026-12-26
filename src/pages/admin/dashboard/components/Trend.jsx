import styled from 'styled-components'

import { cx, Icon } from '@/shared/ui'

const Wrapper = styled.span`
  border-radius: 12px;
  gap: 4px;
  padding-inline: 8px;
  padding-block: 2px;
  display: inline-flex;
  font-size: 12px;
  line-height: ${1 / 0.75};
  background-color: ${({ theme }) => theme.colors.card};
  font-weight: 600;
  align-items: center;
  &.is-down {
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  &.is-up {
    color: ${({ theme }) => theme.colors.successInk};
  }
  .trend-icon {
    width: 12px;
    height: 12px;
  }
`

const Trend = ({ down, children }) => (
  <Wrapper className={cx(down ? 'is-down' : 'is-up')}>
    <Icon name={down ? 'trending-down' : 'trending-up'} className="trend-icon" />
    {children}
  </Wrapper>
)

export default Trend
