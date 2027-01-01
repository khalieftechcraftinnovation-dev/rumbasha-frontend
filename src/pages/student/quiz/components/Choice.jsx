import styled from 'styled-components'

import { cx } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

const Wrapper = styled.button`
  border-radius: 16px;
  gap: 16px;
  padding-inline: 12px;
  padding-block: 10px;
  min-height: 60px;
  display: flex;
  font-size: var(--quiz-answer-size, 16px);
  line-height: 1.5;
  align-items: center;
  color: ${({ theme }) => theme.colors.ink};
  text-align: left;
  ${transition};
  &.is-on {
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  &.is-off {
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .letter {
    border-radius: 12px;
    width: 36px;
    height: 36px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 700;
    place-items: center;
    flex-shrink: 0;
  }
  .letter.is-on {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
  }
  .letter.is-off {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .choice-body {
    gap: 6px;
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
  }
`

export default function Choice({ on, letter, children, onClick }) {
  return (
    <Wrapper
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx(on ? 'is-on' : 'is-off')}
    >
      <span className={cx('letter', on ? 'is-on' : 'is-off')}>{letter}</span>
      <span className="choice-body">{children}</span>
    </Wrapper>
  )
}
