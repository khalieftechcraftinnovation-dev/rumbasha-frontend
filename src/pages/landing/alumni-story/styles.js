import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { Motion, Reveal, RevealGroup, RevealItem } from '@/components/motion'
import { anim, SectionTitle } from '@/components/ui'
import { transition, transitionTransform } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

export const Container = styled.div`
  margin-inline: auto;
  max-width: 1200px;
`

export const PlainTitle = styled(SectionTitle)`
  line-height: 1.5;
`

/* ---------- Hero ---------- */

export const Hero = styled.section`
  background-color: ${({ theme }) => theme.colors.lavender};
  padding: 120px 20px 64px;
`

export const HeroGrid = styled.div`
  margin-top: 32px;
  display: grid;
  align-items: center;
  gap: 48px;

  ${up.lg} {
    grid-template-columns: 440px 1fr;
    gap: 80px;
  }
`

export const Tri = styled.span`
  display: block;
  height: 66px;
  width: 66px;
  background-color: ${({ theme }) => theme.colors.orange};
  clip-path: polygon(0 0, 100% 100%, 0 100%);
`

export const PhotoImg = styled.img`
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: top;
  transition:
    transform 1.2s cubic-bezier(0.4, 0, 0.2, 1),
    scale 1.2s cubic-bezier(0.4, 0, 0.2, 1);
`

export const PhotoBox = styled.div`
  position: relative;
  height: 520px;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 24px 50px rgb(14 17 104 / 0.18);

  ${hover} {
    &:hover ${PhotoImg} {
      scale: 1.05;
    }
  }
`

export const WatchBtn = styled.button`
  position: absolute;
  bottom: 24px;
  left: 24px;
  display: flex;
  height: 48px;
  align-items: center;
  gap: 10px;
  border-radius: 9999px;
  background-color: #fff;
  padding-left: 6px;
  padding-right: 20px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navy};
  box-shadow: ${({ theme }) => theme.shadows.float};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -2px;
    }
  }

  & > span {
    position: relative;
    display: grid;
    height: 36px;
    width: 36px;
    place-items: center;
    border-radius: 9999px;
    background-color: ${({ theme }) => theme.colors.orange};
  }
`

export const PulseRing = styled.span`
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 2px solid ${({ theme }) => theme.colors.orange};
  ${anim.pulseRing}
`

export const Name = styled.h1`
  margin-top: 8px;
  letter-spacing: 0.03em;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.navy};

  ${up.sm} {
    font-size: 48px;
  }
`

export const Meta = styled.p`
  margin-top: 12px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.muted};
`

export const Accepted = styled(Reveal)`
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  border-radius: 16px;
  background-color: #fff;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadows.card};

  & > span:first-child {
    display: grid;
    height: 56px;
    width: 56px;
    place-items: center;
    border-radius: 9999px;
    background-color: ${({ theme }) => theme.colors.lavender};

    img {
      height: 38px;
      width: auto;
    }
  }
  & > div {
    flex: 1;
  }
  & > div p:first-child {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${({ theme }) => theme.colors.muted};
  }
  & > div p:last-child {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
`

export const GreenBadge = styled.span`
  border-radius: 9999px;
  background-color: #e3f6ec;
  padding: 6px 14px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.whatsapp};
`

export const Stats = styled(RevealGroup)`
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  ${up.sm} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0;
  }
`

export const Stat = styled(RevealItem)`
  ${up.sm} {
    padding-inline: 20px;
    ${({ $first }) => ($first ? 'padding-left: 0;' : 'border-left: 1px solid color-mix(in oklab, #c9cbeb 60%, transparent);')}
  }

  p:first-child {
    font-size: 30px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: 0.02em;
    color: ${({ $highlight, theme }) => ($highlight ? theme.colors.orange : theme.colors.navy)};
  }
  p:last-child {
    margin-top: 10px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Quote = styled(Reveal)`
  margin-top: 36px;
  border-left: 3px solid ${({ theme }) => theme.colors.orange};
  padding-left: 24px;

  p {
    font-size: 17px;
    font-weight: 500;
    line-height: 1.65;
    color: ${({ theme }) => theme.colors.navy};
  }
`

/* ---------- Perjalanan ---------- */

export const Journey = styled.section`
  padding: 96px 20px 0;
`

export const CenterHead = styled(Reveal)`
  text-align: center;

  p {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Timeline = styled.div`
  position: relative;
  margin-top: 56px;
`

export const TimelineLine = styled(Motion)`
  position: absolute;
  left: 12.5%;
  right: 12.5%;
  top: 20px;
  display: none;
  height: 2px;
  transform-origin: left;
  background-color: ${({ theme }) => theme.colors.lineStrong};

  ${up.md} {
    display: block;
  }
`

export const Steps = styled(RevealGroup)`
  display: grid;
  gap: 24px;

  ${up.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }
`

export const Step = styled(RevealItem)`
  display: flex;
  flex-direction: column;
  align-items: center;

  & > span {
    position: relative;
    display: grid;
    height: 40px;
    width: 40px;
    place-items: center;
    border-radius: 9999px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 700;
    color: #fff;
    box-shadow: 0 0 0 8px #fff;
    background-color: ${({ $last, theme }) => ($last ? theme.colors.orange : theme.colors.indigo)};
  }
  & > div {
    margin-top: 40px;
    width: 100%;
    flex: 1;
    border-radius: 20px;
    padding: 24px;
    background-color: ${({ $last, theme }) => ($last ? '#fff3ea' : theme.colors.lavender)};
  }
  & > div p:first-child {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ $last, theme }) => ($last ? theme.colors.orange : theme.colors.indigo)};
  }
  h3 {
    margin-top: 8px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.35;
    color: ${({ theme }) => theme.colors.navy};
  }
  h3 + p {
    margin-top: 10px;
    font-size: 13px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
  }
`

/* ---------- Skor & program ---------- */

export const TwoCol = styled.div`
  margin-top: 80px;
  display: grid;
  gap: 24px;

  ${up.lg} {
    grid-template-columns: 760px 1fr;
  }
`

export const ScoreCard = styled(Reveal)`
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  padding: 32px;
  box-shadow: ${({ theme }) => theme.shadows.card};
`

export const CardHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;

  h3 {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.navy};
  }
  h3 + p {
    margin-top: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Chart = styled.div`
  position: relative;
  margin-top: 24px;
  height: 240px;
  padding-left: 32px;
`

export const GridLine = styled.div`
  position: absolute;
  inset-inline: 0;
  display: flex;
  align-items: center;
  gap: 12px;

  span:first-child {
    width: 24px;
    text-align: right;
    font-size: 11px;
    color: ${({ theme }) => theme.colors.muted2};
  }
  span:last-child {
    height: 1px;
    flex: 1;
    background-color: ${({ theme }) => theme.colors.line};
  }
`

export const Bars = styled.div`
  position: absolute;
  bottom: 0;
  left: 48px;
  right: 8px;
  top: 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  align-items: end;
  gap: 24px;
`

export const BarCol = styled.div`
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;

  & > span:last-child {
    margin-top: 8px;
    height: 16px;
    font-size: 11px;
    color: ${({ theme }) => theme.colors.muted2};
  }
`

export const BarValue = styled(Motion)`
  margin-bottom: 6px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
  color: ${({ $last, theme }) => ($last ? theme.colors.navy : theme.colors.muted)};
`

export const Bar = styled(Motion)`
  width: 100%;
  max-width: 52px;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  background: ${({ $last, theme }) => ($last ? 'linear-gradient(180deg, #5b63f5, #3f4197)' : theme.colors.lavender200)};
`

export const ProgramCard = styled(Reveal)`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background: linear-gradient(160deg, #3f4197, #0e1168);
  padding: 32px;
  color: #fff;
  box-shadow: 0 24px 50px rgb(14 17 104 / 0.3);

  & > *:not(:first-child) {
    position: relative;
  }
  & > p:nth-of-type(1) {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${({ theme }) => theme.colors.peach};
  }
  h3 {
    margin-top: 8px;
    font-size: 26px;
    font-weight: 700;
  }
  h3 + p {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: rgb(255 255 255 / 0.7);
  }
  ul {
    margin-top: 24px;
  }
  li {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
  }
  li:not(:last-child) {
    margin-bottom: 14px;
  }
`

export const ProgramHalo = styled.div`
  position: absolute;
  right: -64px;
  top: -64px;
  height: 208px;
  width: 208px;
  border-radius: 9999px;
  background-color: rgb(255 255 255 / 0.06);
`

export const ProgramCta = styled(Link)`
  margin-top: 32px;
  display: flex;
  height: 48px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.orange};
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.shadows.cta};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -2px;
      background-color: ${({ theme }) => theme.colors.orangeHover};
    }
  }
`

/* ---------- Kutipan orang tua ---------- */

export const ParentBox = styled(Reveal)`
  position: relative;
  margin-top: 80px;
  overflow: hidden;
  border-radius: 24px;
  background-color: ${({ theme }) => theme.colors.lavender};
  padding: 48px 32px;

  ${up.sm} {
    padding-inline: 64px;
  }
`

export const ParentHalo = styled.div`
  position: absolute;
  bottom: -96px;
  right: -40px;
  height: 224px;
  width: 224px;
  border-radius: 9999px;
  background-color: color-mix(in oklab, #e0e2f6 70%, transparent);
`

export const ParentRow = styled.div`
  position: relative;
  display: flex;
  gap: 32px;

  & > span:first-child {
    display: none;
    font-family: ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif;
    font-size: 96px;
    font-weight: 700;
    line-height: 0.8;
    color: ${({ theme }) => theme.colors.orange};

    ${up.sm} {
      display: block;
    }
  }
  & > div > p {
    max-width: 860px;
    font-size: 18px;
    font-weight: 500;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.navy};

    ${up.sm} {
      font-size: 20px;
    }
  }
`

export const ParentWho = styled.div`
  margin-top: 24px;
  display: flex;
  align-items: center;
  gap: 12px;

  & > span {
    display: grid;
    height: 44px;
    width: 44px;
    place-items: center;
    border-radius: 9999px;
    background-color: ${({ theme }) => theme.colors.indigo};
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 700;
    color: #fff;
  }
  p:first-child {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
  p:last-child {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.muted};
  }
`

/* ---------- Kisah lain ---------- */

export const Arrow = styled.span`
  display: inline-block;
  ${transitionTransform}
`

export const OthersHead = styled(Reveal)`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  a {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.orange};

    ${hover} {
      &:hover ${Arrow} {
        translate: 4px 0;
      }
    }
  }
`

export const OthersGrid = styled(RevealGroup)`
  margin-top: 32px;
  display: grid;
  gap: 24px;

  ${up.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

export const OtherCard = styled(RevealItem)`
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -6px;
      box-shadow: ${({ theme }) => theme.shadows.float};
    }
    &:hover ${Arrow} {
      translate: 4px 0;
    }
  }

  & > div {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  img {
    height: 60px;
    width: 60px;
    border-radius: 9999px;
    object-fit: cover;
  }
  & > div p:first-child {
    font-size: 16px;
    line-height: 1.5;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.navy};
  }
  & > div p:last-child {
    margin-top: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.muted};
  }
  & > p {
    margin-top: 20px;
    font-size: 14px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
  }
  & > a {
    margin-top: 20px;
    display: inline-block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.orange};
  }
`

/* ---------- Kisah yang belum terbit (fitur tambahan) ---------- */

export const Soon = styled.section`
  background-color: ${({ theme }) => theme.colors.lavender};
  padding: 120px 20px 96px;

  h1 {
    margin-top: 24px;
    letter-spacing: 0.03em;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.36;
    color: ${({ theme }) => theme.colors.navy};
    ${up.sm} {
      font-size: 40px;
    }
  }
  h1 + p {
    margin-top: 12px;
    max-width: 560px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const SoonBack = styled(Link)`
  margin-top: 28px;
  display: inline-flex;
  height: 52px;
  align-items: center;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.orange};
  padding-inline: 26px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.cta};
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -2px;
      background-color: ${({ theme }) => theme.colors.orangeHover};
    }
  }
`
