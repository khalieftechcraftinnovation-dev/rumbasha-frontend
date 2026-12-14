import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { pdfBlocks } from '@/shared/student/pdf'

const Wrapper = styled.div`
  gap: 16px;
  min-height: 100%;
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  isolation: isolate;
  position: relative;
  .sheet-mark {
    inset: 0;
    display: grid;
    z-index: -10;
    position: absolute;
    overflow: hidden;
    place-items: center;
    pointer-events: none;
    user-select: none;
  }
  .sheet-mark-image {
    height: auto;
    width: 78%;
    rotate: -28deg;
    opacity: 0.07;
  }
  .sheet-kicker {
    padding-bottom: 12px;
    font-size: 11px;
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.subtle};
    letter-spacing: 0.08em;
  }
  .sheet-title {
    margin-top: calc(8px * -1);
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .sheet-text {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .sheet-lines {
    gap: 10px;
    display: flex;
    flex-direction: column;
  }
  .sheet-line {
    border-radius: 9999px;
    height: 8px;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .sheet-formula {
    padding-block: 8px;
    font-size: 22px;
    text-align: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .sheet-box {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 10px;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
  }
  .sheet-list {
    padding-left: 20px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    list-style-type: disc;
    color: ${({ theme }) => theme.colors.ink2};
    & > :not(:last-child) {
      margin-bottom: 4px;
    }
  }
  .sheet-foot {
    margin-top: auto;
    padding-top: 12px;
    display: flex;
    font-size: 11px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    justify-content: space-between;
    color: ${({ theme }) => theme.colors.faint};
  }
`

const WIDTHS = [92, 85, 97, 66, 88]

export default function Sheet({ material, page }) {
  const blocks = pdfBlocks(material, page)
  return (
    <Wrapper>
      <div aria-hidden className="sheet-mark">
        <img
          src="/images/logo-rumbasha.webp"
          alt=""
          width={560}
          height={174}
          draggable={false}
          className="sheet-mark-image"
        />
      </div>
      {blocks.map((b, i) => {
        if (b.kind === 'label')
          return (
            <p key={i} className="sheet-kicker">
              {b.text}
            </p>
          )
        if (b.kind === 'h')
          return (
            <h2 key={i} className="sheet-title">
              {b.text}
            </h2>
          )
        if (b.kind === 'p')
          return (
            <p key={i} className="sheet-text">
              <MathText text={b.text} />
            </p>
          )
        if (b.kind === 'lines')
          return (
            <div key={i} aria-hidden className="sheet-lines">
              {Array.from({ length: b.n }, (_, n) => (
                <span
                  key={n}
                  className="sheet-line"
                  style={{ width: `${WIDTHS[(i + n) % WIDTHS.length]}%` }}
                />
              ))}
            </div>
          )
        if (b.kind === 'math')
          return (
            <p key={i} className="sheet-formula">
              <MathText text={b.text} />
            </p>
          )
        if (b.kind === 'note')
          return (
            <p key={i} className="sheet-box">
              {b.text}
            </p>
          )
        return (
          <ul key={i} className="sheet-list">
            {b.items.map((item) => (
              <li key={item}>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        )
      })}
      <p className="sheet-foot">
        <span>Rumbasha Learning Center</span>
        <span>
          {page} / {material.pages}
        </span>
      </p>
    </Wrapper>
  )
}
