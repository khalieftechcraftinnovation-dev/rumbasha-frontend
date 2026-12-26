import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { LETTERS, OptionImage } from '@/shared/components/Question'
import { Badge, cx, Icon } from '@/shared/ui'

const Wrapper = styled.div`
  gap: 8px;
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  .option {
    border-radius: 16px;
    gap: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    min-height: 56px;
    display: flex;
    align-items: center;
  }
  .option-letter {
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
  .option-body {
    gap: 6px;
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
    color: ${({ theme }) => theme.colors.ink};
  }

  .option.is-key {
    border: 2px solid ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successTint};
  }
  .option.is-wrong {
    border: 2px solid ${({ theme }) => theme.colors.destructive};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
  }
  .option.is-plain {
    border: 1px solid transparent;
  }
  .is-key .option-letter {
    background-color: ${({ theme }) => theme.colors.success};
    color: #fff;
  }
  .is-wrong .option-letter {
    background-color: ${({ theme }) => theme.colors.destructive};
    color: #fff;
  }
  .is-plain .option-letter {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
`

export default function Options({ options }) {
  return (
    <Wrapper>
      {options.map((o, i) => {
        const wrong = o.mine && !o.key
        return (
          <div key={i} className={cx('option', o.key ? 'is-key' : wrong ? 'is-wrong' : 'is-plain')}>
            <span className="option-letter">{LETTERS[i]}</span>
            <span className="option-body">
              <span>
                <MathText text={o.text} />
              </span>
              {(o.imageId || o.src) && <OptionImage id={o.imageId} src={o.src} />}
            </span>
            {o.key ? (
              <Badge variant="success">
                <Icon name="check" />
                {o.mine ? 'Jawabanmu' : 'Kunci'}
              </Badge>
            ) : (
              wrong && (
                <Badge variant="danger">
                  <Icon name="x" />
                  Jawabanmu
                </Badge>
              )
            )}
          </div>
        )
      })}
    </Wrapper>
  )
}
