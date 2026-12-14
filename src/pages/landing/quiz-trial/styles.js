import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { Button, Card, Rumbi } from '@/components/app-ui'
import { hover, up } from '@/styles/theme'

import { C } from './constants'

export const Page = styled.div`
  min-height: 100dvh;
  background-color: #fff;
`

export const HeaderBar = styled.header`
  border-bottom: 1px solid ${C.border};
`

export const HeaderInner = styled.div`
  margin-inline: auto;
  display: flex;
  height: 64px;
  max-width: 1100px;
  align-items: center;
  justify-content: space-between;
  padding-inline: 16px;

  ${up.sm} {
    padding-inline: 24px;
  }
`

export const HeaderNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  ${up.sm} {
    gap: 12px;
  }
`

export const NavText = styled(Link)`
  padding-inline: 12px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${C.ink};
  ${({ $hideMobile }) =>
    $hideMobile &&
    css`
      display: none;
      ${up.sm} {
        display: block;
      }
    `}

  ${hover} {
    &:hover {
      color: ${C.primary};
    }
  }
`

/* ---------- Form data calon murid ---------- */

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Two = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
`

export const Privacy = styled.p`
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${C.subtle};

  svg {
    margin-top: 2px;
    height: 14px;
    width: 14px;
    flex-shrink: 0;
  }
`

/* ---------- Fase 1: intro ---------- */

export const IntroMain = styled.main`
  margin-inline: auto;
  display: grid;
  max-width: 980px;
  align-items: center;
  gap: 32px;
  padding: 32px 20px 48px;

  ${up.lg} {
    grid-template-columns: 1fr 420px;
    padding-top: 56px;
  }
`

export const IntroText = styled.section`
  text-align: center;

  ${up.lg} {
    text-align: left;
  }

  h1 {
    margin-top: 16px;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.25;
    color: ${C.ink};

    ${up.sm} {
      font-size: 34px;
    }
  }
  h1 + p {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.5;
    color: ${C.ink2};
  }
`

export const IntroRumbi = styled(Rumbi)`
  margin-inline: auto;
  margin-top: 24px;
  display: none;
  height: 200px;

  ${up.lg} {
    margin-inline: 0;
    display: block;
  }
`

export const FormCard = styled(Card)`
  padding: 24px;

  & > p:first-child {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${C.ink};
  }
  & > p:nth-child(2) {
    margin-bottom: 20px;
    margin-top: 2px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${C.subtle};
  }
`

/* ---------- Fase 2: soal ---------- */

export const QuizMain = styled.main`
  margin-inline: auto;
  display: grid;
  max-width: 1100px;
  gap: 32px;
  padding: 20px 16px 112px;

  ${up.sm} {
    padding-inline: 24px;
  }
  ${up.lg} {
    grid-template-columns: minmax(0, 1fr) 300px;
    padding-bottom: 48px;
  }
`

export const QHead = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  & > div {
    flex: 1;
  }
  & > div > p:first-child {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${C.subtle};
  }
  & > div > p:nth-child(2) {
    font-weight: 600;
    color: ${C.ink};
  }
`

export const Progress = styled.div`
  margin-top: 8px;
  height: 4px;
  border-radius: 9999px;
  background-color: ${C.surface};

  div {
    height: 4px;
    border-radius: 9999px;
    background-color: ${C.primary};
    transition: width 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  }
`

export const Timer = styled.span`
  display: inline-flex;
  height: 32px;
  align-items: center;
  gap: 6px;
  border-radius: 16px;
  background-color: ${C.accentSoft};
  padding-inline: 12px;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${C.accentInk};

  svg {
    height: 16px;
    width: 16px;
  }
`

export const Prompt = styled.h1`
  margin-top: 12px;
  padding-right: 64px;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.625;
  color: ${C.ink};
`

export const Options = styled.div`
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Option = styled.button`
  display: flex;
  min-height: 60px;
  align-items: center;
  gap: 16px;
  border-radius: 16px;
  padding: 10px 12px;
  text-align: left;
  font-size: 16px;
  line-height: 1.5;
  color: ${C.ink};
  transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  ${({ $active }) =>
    $active
      ? css`
          border: 2px solid ${C.primary};
          background-color: ${C.primarySoft};
        `
      : css`
          border: 1px solid transparent;
          ${hover} {
            &:hover {
              background-color: ${C.surface};
            }
          }
        `}

  & > span:first-child {
    display: grid;
    height: 36px;
    width: 36px;
    flex-shrink: 0;
    place-items: center;
    border-radius: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 700;
    background-color: ${({ $active }) => ($active ? C.primary : C.surface)};
    color: ${({ $active }) => ($active ? '#fff' : C.ink2)};
  }
`

export const Bottom = styled.div`
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  border-top: 1px solid ${C.border};
  background-color: #fff;
  padding: 12px 16px;

  ${up.lg} {
    position: static;
    margin-top: 32px;
    border: 0;
    padding: 0;
  }
`

export const HideMobile = styled.span`
  display: none;
  ${up.sm} {
    display: inline;
  }
`

export const NextBtn = styled(Button)`
  margin-left: auto;
  flex: 1;
  ${up.sm} {
    flex: none;
  }
`

export const Aside = styled.aside`
  display: none;
  flex-direction: column;
  gap: 16px;

  ${up.lg} {
    display: flex;
  }
`

export const AsideCard = styled(Card)`
  padding: 20px;

  & > div {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  & > div p {
    font-weight: 600;
    color: ${C.ink};
  }
  & > p {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${C.subtle};
  }
`

export const SaveTip = styled.div`
  display: flex;
  gap: 12px;
  border-radius: 20px;
  background-color: ${C.accentSoft};
  padding: 16px;

  & > span {
    display: grid;
    height: 32px;
    width: 32px;
    flex-shrink: 0;
    place-items: center;
    border-radius: 9999px;
    background-color: #fff;
    color: ${C.accent};

    svg {
      height: 16px;
      width: 16px;
    }
  }
  p:first-child {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${C.ink};
  }
  p:last-child {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${C.ink2};
  }
`

/* ---------- Fase 3: hasil ---------- */

export const ResultMain = styled.main`
  margin-inline: auto;
  max-width: 440px;
  padding: 32px 20px 40px;
  text-align: center;
`

export const Score = styled.p`
  color: ${C.ink};

  span:first-child {
    font-size: 64px;
    font-weight: 700;
    line-height: 1;
  }
  span:last-child {
    font-size: 20px;
    line-height: 1.4;
    color: ${C.subtle};
  }
`

export const ResultCard = styled(Card)`
  margin-top: 24px;
  padding: 20px;
  text-align: left;

  & > div:first-child {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  & > div:first-child p:first-child {
    font-weight: 600;
    color: ${C.ink};
  }
  & > div:first-child p:last-child {
    margin-top: 2px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${C.subtle};
  }
`

export const Bars = styled.div`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  span {
    height: 8px;
    border-radius: 9999px;
    background-color: ${C.surface};
  }
`

export const Suggest = styled(Link)`
  margin-top: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: 16px;
  padding: 8px 4px;
  text-align: left;

  ${hover} {
    &:hover {
      background-color: ${C.sidebar};
    }
  }

  & > div {
    flex: 1;
  }
  p:first-child,
  p:last-child {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${C.subtle};
  }
  p:nth-child(2) {
    font-weight: 600;
    color: ${C.ink};
  }
`
