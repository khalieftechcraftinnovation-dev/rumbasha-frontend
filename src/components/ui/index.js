import styled, { css } from 'styled-components'

import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

/* ---------- Mixins ---------- */

export const anim = {
  float: css`
    animation: float 6s ease-in-out infinite;
  `,
  floatSlow: css`
    animation: float 9s ease-in-out infinite;
  `,
  spinSlow: css`
    animation: spin 24s linear infinite;
  `,
  pulseRing: css`
    animation: pulse-ring 2.2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite;
  `,
  appScroll: css`
    animation: app-scroll 20s ease-in-out infinite;
  `,
  marquee: css`
    animation: marquee var(--marquee-duration, 40s) linear infinite;
  `,
  marqueeReverse: css`
    animation: marquee-reverse var(--marquee-duration, 40s) linear infinite;
  `
}

/* ---------- Tipografi ---------- */

// text-sm font-semibold uppercase tracking-[2px] text-orange
export const Eyebrow = styled.p`
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: ${({ $color, theme }) => $color || theme.colors.orange};
`

// heading-tracking text-[26px] font-bold leading-[1.36] text-navy sm:text-[32px]
export const SectionTitle = styled.h2`
  letter-spacing: 0.03em;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.36;
  color: ${({ $color, theme }) => $color || theme.colors.navy};

  ${up.sm} {
    font-size: 32px;
  }
`

export const Accent = styled.span`
  color: ${({ theme }) => theme.colors.orange};
`

/* ---------- Tombol ---------- */

// inline-flex h-[52px] items-center rounded-xl bg-orange px-[26px] text-base font-semibold text-white shadow-cta
// transition hover:-translate-y-0.5 hover:bg-[#ff9248]
export const OrangeLink = styled.a`
  display: inline-flex;
  height: ${({ $h = 52 }) => $h}px;
  align-items: center;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.orange};
  padding-inline: ${({ $px = 26 }) => $px}px;
  font-size: ${({ $fs = 16 }) => $fs}px;
  line-height: 1.5;
  font-weight: 600;
  color: #fff;
  box-shadow: ${({ theme, $noShadow }) => ($noShadow ? 'none' : theme.shadows.cta)};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -2px;
      background-color: ${({ theme }) => theme.colors.orangeHover};
    }
  }
`

// inline-flex h-[52px] items-center rounded-xl border-[1.5px] border-navy px-[26px] text-base font-semibold text-navy
// transition hover:bg-navy hover:text-white
export const OutlineNavyLink = styled.a`
  display: inline-flex;
  height: 52px;
  align-items: center;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.colors.navy};
  padding-inline: 26px;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navy};
  ${transition}

  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.navy};
      color: #fff;
    }
  }
`
