import styled from 'styled-components'

const Note = styled.p`
  border-radius: 12px;
  padding-inline: 12px;
  padding-block: 8px;
  margin-bottom: 16px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  background-color: ${({ theme }) => theme.colors.destructiveSoft};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.destructiveInk};
`

const ErrorNote = ({ children }) => <Note>{children}</Note>

export default ErrorNote
