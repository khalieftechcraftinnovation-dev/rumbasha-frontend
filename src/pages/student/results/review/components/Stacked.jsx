import styled from 'styled-components'

import RumathWork from '@/shared/components/RumathWork'
import { rumathLayout } from '@/shared/student/rumath'
import { cx } from '@/shared/ui'
import { up } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 12px;
  margin-top: 16px;
  display: grid;
  ${up.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .answer {
    padding: 16px;
    border-radius: 16px;
    display: flex;
    border-width: 2px;
    flex-direction: column;
  }
  .answer.is-ok {
    border-color: ${({ theme }) => theme.colors.success};
  }
  .answer.is-wrong {
    border-color: ${({ theme }) => theme.colors.destructive};
  }
  .answer-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .answer-work {
    padding-top: 8px;
    display: flex;
    flex: 1 1 0%;
    justify-content: center;
    overflow-x: auto;
  }
  .correct {
    padding: 16px;
    border-radius: 16px;
    display: flex;
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successTint};
    flex-direction: column;
  }
  .correct-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.successInk};
  }
`

export default function Stacked({ q }) {
  const layout = rumathLayout(q.prompt)
  const ok = q.status === 'benar'
  return (
    <Wrapper>
      <div className={cx('answer', ok ? 'is-ok' : 'is-wrong')}>
        <p className="answer-label">Jawabanmu</p>
        <div className="answer-work">
          <RumathWork layout={layout} values={q.values} />
        </div>
      </div>
      <div className="correct">
        <p className="correct-label">Cara yang benar</p>
        <div className="answer-work">
          <RumathWork layout={layout} values={layout.expect} />
        </div>
      </div>
    </Wrapper>
  )
}
