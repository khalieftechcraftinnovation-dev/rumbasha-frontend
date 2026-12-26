import { Button } from 'antd'
import styled from 'styled-components'

import Block from '@/shared/admin/components/Block'
import { cx } from '@/shared/ui'

import { TYPES } from '../constants'

const Wrapper = styled.div`
  gap: 8px;
  max-width: 560px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  .type.ant-btn {
    border-radius: 16px;
    padding-inline: 16px;
    padding-block: 12px;
    height: auto;
    display: flex;
    flex-direction: column;
    gap: 0;
    align-items: flex-start;
    text-align: left;
    white-space: normal;
    font-weight: 400;
  }
  .type.is-on.ant-btn,
  .type.is-on.ant-btn:not(:disabled):hover,
  .type.is-on.ant-btn:not(:disabled):active {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.primary};
  }
  .type.is-off.ant-btn:not(:disabled):hover,
  .type.is-off.ant-btn:not(:disabled):active {
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .type-name {
    gap: 8px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .type-dot {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
    flex-shrink: 0;
  }
  .type-dot.is-on {
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
  .type-dot.is-off {
    background-color: ${({ theme }) => theme.colors.appBorder};
  }
  .type-sub {
    padding-left: 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function TypeSection({ type, setType }) {
  return (
    <Block title="Tipe soal" hint="Form jawaban di bawah menyesuaikan tipe.">
      <Wrapper>
        {TYPES.map(([key, label, sub]) => (
          <Button
            key={key}
            type="text"
            aria-pressed={type === key}
            onClick={() => setType(key)}
            className={cx('type', type === key ? 'is-on' : 'is-off')}
          >
            <span className="type-name">
              <span className={cx('type-dot', type === key ? 'is-on' : 'is-off')} /> {label}
            </span>
            <span className="type-sub">{sub}</span>
          </Button>
        ))}
      </Wrapper>
    </Block>
  )
}
