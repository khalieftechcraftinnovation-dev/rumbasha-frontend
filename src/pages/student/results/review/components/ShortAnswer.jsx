import styled from 'styled-components'

import { cx } from '@/shared/ui'

const Wrapper = styled.div`
  gap: 12px;
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  .key-box {
    padding: 12px;
    border-radius: 16px;
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successTint};
  }
  .key-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .value {
    font-size: 20px;
    line-height: 1.4;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink};
  }
  .given {
    padding: 12px;
    border-radius: 16px;
    border-width: 2px;
  }
  .given.is-ok {
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successTint};
  }
  .given.is-wrong {
    border-color: ${({ theme }) => theme.colors.destructive};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
  }
  .given-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function ShortAnswer({ q }) {
  const ok = q.status === 'benar'
  return (
    <Wrapper>
      <div className="key-box">
        <p className="key-label">Kunci</p>
        <p className="value">{q.key}</p>
      </div>
      <div className={cx('given', ok ? 'is-ok' : 'is-wrong')}>
        <p className="given-label">Jawabanmu</p>
        <p className="value">{q.given || '–'}</p>
      </div>
    </Wrapper>
  )
}
