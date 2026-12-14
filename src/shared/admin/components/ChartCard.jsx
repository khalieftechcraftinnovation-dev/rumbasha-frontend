import styled from 'styled-components'

import { Card } from '@/shared/ui'
import { up } from '@/styles/theme'

const Wrapper = styled(Card)`
  padding: 20px;

  ${up.sm} {
    padding: 24px;
  }

  .chart-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .chart-sub {
    margin-bottom: 12px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const ChartCard = ({ title, sub, children, className }) => (
  <Wrapper className={className}>
    <p className="chart-title">{title}</p>
    <p className="chart-sub">{sub}</p>
    {children}
  </Wrapper>
)

export default ChartCard
