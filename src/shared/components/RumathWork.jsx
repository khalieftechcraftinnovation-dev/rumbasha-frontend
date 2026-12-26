// Kotak hitung bersusun. Dengan onChange: bisa diisi; tanpa onChange: tampilan saja.
// Warna langsung hijau/merah sesuai kunci, sama seperti aslinya.
import { useRef } from 'react'
import styled from 'styled-components'

import { cx } from '@/shared/ui'
import { transitionColors } from '@/styles/mixins'
import { up } from '@/styles/theme'

const Wrapper = styled.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  font-variant-numeric: tabular-nums;

  &.is-division {
    padding-left: 36px;

    ${up.sm} {
      padding-left: 40px;
    }
  }

  .work-first {
    padding-left: 6px;
  }
  .work-rest {
    border-left-width: 2px;
    border-top-width: 2px;
    border-color: ${({ theme }) => theme.colors.ink};
    padding-left: 4px;
  }
  .work-row {
    position: relative;
    display: flex;
    border-bottom-width: 2px;
    border-color: transparent;
  }
  .work-row.is-under {
    border-color: ${({ theme }) => theme.colors.ink};
  }

  .cell {
    display: grid;
    width: 36px;
    height: 40px;
    flex-shrink: 0;
    place-items: center;

    ${up.sm} {
      width: 40px;
      height: 44px;
    }
  }
  .cell.is-digit,
  .cell.is-divisor {
    font-size: 20px;
    line-height: ${1.75 / 1.25};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};

    ${up.sm} {
      font-size: 22px;
    }
  }
  .cell.is-input {
    padding: 2px;
  }
  .cell.is-divisor {
    position: absolute;
    top: 0;
    right: 100%;
    margin-right: 6px;
  }
  .cell.is-sign {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.subtle};
  }

  .box {
    width: 100%;
    height: 100%;
    border-radius: 8px;
    border-width: 2px;
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
  }
  input.box {
    text-align: center;
    outline-style: none;
    ${transitionColors}

    &:focus {
      box-shadow: 0 0 0 2px
        color-mix(in oklab, ${({ theme }) => theme.colors.primary} 40%, transparent);
    }
  }
  span.box {
    display: grid;
    place-items: center;
  }
  .box.is-right {
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .box.is-wrong {
    border-color: ${({ theme }) => theme.colors.destructive};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .box.is-blank {
    border-style: dashed;
    border-color: ${({ theme }) => theme.colors.lineStrong};
    background-color: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.ink};
  }
`

export default function RumathWork({ layout, values, onChange, label }) {
  const refs = useRef([])
  const count = layout.expect.length
  const focus = (i) => {
    refs.current[i]?.focus()
    refs.current[i]?.select()
  }

  const tone = (value, i) =>
    value ? (value === layout.expect[i] ? 'is-right' : 'is-wrong') : 'is-blank'

  const cell = (slot, key) => {
    if (!slot) return <span key={key} className="cell" />
    if (slot.t === 'digit')
      return (
        <span key={key} className="cell is-digit">
          {slot.v}
        </span>
      )
    const { i } = slot
    const value = values[i] ?? ''
    return (
      <span key={key} className="cell is-input">
        {onChange ? (
          <input
            ref={(el) => {
              refs.current[i] = el
            }}
            value={value}
            inputMode="numeric"
            autoComplete="off"
            aria-label={`${label ?? 'Kotak'} ${i + 1}`}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const digit = e.target.value.replace(/\D/g, '').slice(-1)
              onChange(i, digit)
              if (digit && i + 1 < count) focus(i + 1)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !values[i] && i > 0) {
                e.preventDefault()
                onChange(i - 1, '')
                focus(i - 1)
              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault()
                focus(e.key === 'ArrowRight' ? Math.min(count - 1, i + 1) : Math.max(0, i - 1))
              }
            }}
            className={cx('box', tone(value, i))}
          />
        ) : (
          <span className={cx('box', tone(value, i))}>{value}</span>
        )}
      </span>
    )
  }

  const row = (r, key) => (
    <div key={key} className={cx('work-row', r.under && 'is-under')}>
      {r.dividend && <span className="cell is-divisor">{layout.b}</span>}
      <span className="cell is-sign">{r.sign ?? ''}</span>
      {r.slots.map(cell)}
    </div>
  )

  if (layout.op !== '÷') return <Wrapper>{layout.rows.map(row)}</Wrapper>
  const [first, ...rest] = layout.rows
  return (
    <Wrapper className="is-division">
      <div className="work-first">{row(first, 0)}</div>
      <div className="work-rest">{rest.map((r, i) => row(r, i + 1))}</div>
    </Wrapper>
  )
}
