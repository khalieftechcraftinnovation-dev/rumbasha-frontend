import styled from 'styled-components'

const Term = styled.dt`
  color: ${({ theme }) => theme.colors.subtle};
`

const Value = styled.dd`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  text-align: right;
`

const FragmentPair = ({ term, value }) => (
  <>
    <Term>{term}</Term>
    <Value>{value}</Value>
  </>
)

export default FragmentPair
