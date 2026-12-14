import styled from 'styled-components'

import { BS_OPTIONS } from '@/shared/components/Question'
import { cx, Icon } from '@/shared/ui'

const Wrapper = styled.div`
  gap: 8px;
  max-width: 360px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  .truth {
    border-radius: 16px;
    gap: 8px;
    height: 48px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    justify-content: center;
  }
  .truth.is-on {
    background-color: ${({ theme }) => theme.colors.success};
    color: #ffffff;
  }
  .truth.is-off {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .truth-icon {
    width: 16px;
    height: 16px;
  }
`

export default function TrueFalseAnswers({ truth, setTruth }) {
  return (
    <Wrapper>
      {BS_OPTIONS.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={truth === String(i)}
          onClick={() => setTruth(String(i))}
          className={cx('truth', truth === String(i) ? 'is-on' : 'is-off')}
        >
          {truth === String(i) && <Icon name="check" className="truth-icon" />} {label}
        </button>
      ))}
    </Wrapper>
  )
}
