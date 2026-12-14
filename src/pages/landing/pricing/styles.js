import styled from 'styled-components'

import { Motion, Reveal } from '@/components/motion'
import { hover, up } from '@/styles/theme'

export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #f4f5ff 0, #f4f5ff 640px, #ffffff 640px);
  padding: 120px 20px 40px;
`

export const Triangles = styled.div`
  position: absolute;
  right: 6%;
  top: 160px;
  display: none;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  ${up.lg} {
    display: grid;
  }
`

export const Triangle = styled(Motion)`
  display: block;
  height: 70px;
  width: 70px;
  background-color: ${({ theme }) => theme.colors.orange};
  clip-path: polygon(0 0, 100% 100%, 0 100%);
`

export const Inner = styled.div`
  position: relative;
  margin-inline: auto;
  max-width: 1200px;
`

export const Crumbs = styled.nav`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};

  a {
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.orange};
      }
    }
  }
  span.sep {
    margin-inline: 8px;
  }
  span.cur {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
`

export const Intro = styled.div`
  margin-inline: auto;
  margin-top: 40px;
  max-width: 760px;
  text-align: center;

  & p:first-child {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${({ theme }) => theme.colors.orange};
  }
  h1 {
    margin-top: 12px;
    text-wrap: balance;
    font-size: 30px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: 0;
    color: ${({ theme }) => theme.colors.navy};

    ${up.sm} {
      font-size: 40px;
    }
  }
  h1 + p {
    margin-inline: auto;
    margin-top: 16px;
    max-width: 700px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Picker = styled.div`
  margin-top: 36px;
  display: flex;
  flex-direction: column;
  align-items: center;

  & > p {
    margin-bottom: 8px;
    text-align: center;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.navy};
  }
`

export const TabList = styled.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  padding: 6px;
  box-shadow: 0 4px 14px rgb(14 17 104 / 0.06);
`

export const Pill = styled.span`
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.indigo};
  transition:
    translate 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`

export const Tab = styled.button`
  position: relative;
  height: 40px;
  min-width: 104px;
  border-radius: 8px;
  padding-inline: 16px;
  font-size: 13px;
  font-weight: 600;
  transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${({ $active, theme }) => ($active ? '#fff' : theme.colors.navy)};

  ${hover} {
    &:hover {
      color: ${({ $active, theme }) => ($active ? '#fff' : theme.colors.orange)};
    }
  }

  span {
    position: relative;
  }
`

export const Cards = styled(Motion)`
  margin-top: 64px;
  display: grid;
  align-items: start;
  gap: 28px;

  ${up.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

export const Note = styled.p`
  margin-inline: auto;
  margin-top: 40px;
  max-width: 1000px;
  text-align: center;
  font-size: 13px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
`

export const Compare = styled.section`
  padding: 56px 20px 96px;
`

export const CompareHead = styled(Reveal)`
  text-align: center;

  p {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`
