import { Button } from 'antd'
import styled, { css } from 'styled-components'

import { media } from '@/styles/theme'

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.container};
  margin: 0 auto;
  padding: 0 20px;
`

export const Section = styled.section`
  padding: ${({ $pad = '80px' }) => `${$pad} 0`};
  position: relative;
  background: ${({ $bg }) => $bg || 'transparent'};

  ${media.md} {
    padding: 56px 0;
  }
`

export const Eyebrow = styled.span`
  display: inline-block;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.orange};
  margin-bottom: 12px;
`

export const Title = styled.h2`
  font-size: ${({ $size = 36 }) => `${$size}px`};
  font-weight: 800;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.navy};
  text-align: ${({ $align = 'left' }) => $align};

  ${media.md} {
    font-size: ${({ $size = 36 }) => `${Math.round($size * 0.72)}px`};
  }
`

export const Muted = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ $size = 16 }) => `${$size}px`};
  line-height: 1.7;
  text-align: ${({ $align = 'left' }) => $align};
`

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`

const buttonBase = css`
  height: 48px;
  padding: 0 26px;
  border-radius: ${({ theme }) => theme.radius.md};
  font-weight: 700;
  font-size: 15px;
`

/** Tombol oranye utama (antd Button + styled-components) */
export const OrangeButton = styled(Button)`
  ${buttonBase}
  &.ant-btn {
    background: ${({ theme }) => theme.gradients.orange};
    border: none;
    color: #fff;
    box-shadow: ${({ theme }) => theme.shadow.orange};
  }
  &.ant-btn:not(:disabled):hover {
    background: ${({ theme }) => theme.colors.orangeDark};
    color: #fff;
  }
`

export const OutlineButton = styled(Button)`
  ${buttonBase}
  &.ant-btn {
    border: 1.5px solid ${({ theme }) => theme.colors.navy};
    color: ${({ theme }) => theme.colors.navy};
    background: #fff;
  }
  &.ant-btn:not(:disabled):hover {
    border-color: ${({ theme }) => theme.colors.orange};
    color: ${({ theme }) => theme.colors.orange};
  }
`

export const NavyButton = styled(Button)`
  ${buttonBase}
  &.ant-btn {
    background: ${({ theme }) => theme.gradients.indigo};
    border: none;
    color: #fff;
  }
  &.ant-btn:not(:disabled):hover {
    background: ${({ theme }) => theme.colors.navy};
    color: #fff;
  }
`
