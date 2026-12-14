import styled from 'styled-components'

import { Icon } from '@/shared/ui'

const LeadIcon = styled(Icon)`
  width: 20px;
  height: 20px;
  color: ${({ theme }) => theme.colors.ink};
`

const Text = styled.span`
  flex: 1 1 0%;
  text-align: left;
  .text-title {
    display: block;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .text-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Chevron = styled(Icon)`
  width: 16px;
  height: 16px;
  color: ${({ theme }) => theme.colors.faint};
`

export default function MenuText({ icon, title, sub }) {
  return (
    <>
      <LeadIcon name={icon} />
      <Text>
        <span className="text-title">{title}</span>
        {sub && <span className="text-sub">{sub}</span>}
      </Text>
      <Chevron name="chevron-right" />
    </>
  )
}
