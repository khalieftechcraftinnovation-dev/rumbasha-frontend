import styled from 'styled-components'

import { cx } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 8px;
  display: flex;
  flex-wrap: wrap;
  .chip {
    border-radius: 18px;
    padding-inline: 16px;
    height: 36px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    ${transition};
  }
  .chip.is-on {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
    box-shadow: 0 6px 14px 0 #3f419759;
  }
  .chip.is-off {
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
`

export default function ChoiceChips({ value, onChange, items }) {
  return (
    <Wrapper>
      {items.map(([v, label]) => (
        <button
          key={label}
          type="button"
          aria-pressed={v === value}
          onClick={() => onChange(v)}
          className={cx('chip', v === value ? 'is-on' : 'is-off')}
        >
          {label}
        </button>
      ))}
    </Wrapper>
  )
}
