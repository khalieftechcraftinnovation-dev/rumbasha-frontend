import styled from 'styled-components'

import { up } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 16px;
  padding-block: 24px;
  display: grid;
  border-bottom-width: 1px;
  border-color: ${({ theme }) => theme.colors.border2};
  ${up.lg} {
    grid-template-columns: 200px 1fr;
  }
  .block-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .block-hint {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .block-body {
    min-width: 0;
  }
`

const Block = ({ title, hint, children }) => (
  <Wrapper>
    <div>
      <p className="block-title">{title}</p>
      <p className="block-hint">{hint}</p>
    </div>
    <div className="block-body">{children}</div>
  </Wrapper>
)

export default Block
