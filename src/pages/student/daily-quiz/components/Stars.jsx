import styled from 'styled-components'

import { cx } from '@/shared/ui'

const Wrapper = styled.span`
  gap: 2px;
  display: inline-flex;
  .star {
    width: 14px;
    height: 14px;
  }
  .star.is-on {
    fill: #fbbf24;
    stroke: #f59e0b;
  }
  .star.is-off {
    fill: none;
    stroke: #c9cbe0;
  }
`

const Stars = ({ n }) => (
  <Wrapper aria-label={`${n} dari 3 bintang`}>
    {[1, 2, 3].map((i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        strokeWidth="2"
        className={cx('star', i <= n ? 'is-on' : 'is-off')}
      >
        <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
      </svg>
    ))}
  </Wrapper>
)

export default Stars
