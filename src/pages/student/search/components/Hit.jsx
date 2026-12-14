import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { hover } from '@/styles/theme'

const Wrapper = styled(Link)`
  gap: 16px;
  padding-block: 16px;
  display: flex;
  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.sidebar};
    }
  }
  .hit-body {
    min-width: 0;
  }
  .hit-crumb {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .hit-title {
    font-size: 16px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .hit-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .hit-meta {
    margin-top: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function Hit({ to, thumb, crumb, title, body, meta }) {
  return (
    <Wrapper to={to}>
      {thumb}
      <div className="hit-body">
        <p className="hit-crumb">{crumb}</p>
        <p className="hit-title">{title}</p>
        {body && <p className="hit-text">{body}</p>}
        {meta && <p className="hit-meta">{meta}</p>}
      </div>
    </Wrapper>
  )
}
