import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { Reveal } from '@/components/motion'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

export const Hero = styled.section`
  background-color: ${({ theme }) => theme.colors.lavender};
  padding: 120px 20px 72px;
`

export const Container = styled.div`
  margin-inline: auto;
  max-width: 1200px;
`

export const Intro = styled(Reveal)`
  margin-inline: auto;
  margin-top: 40px;
  max-width: 680px;
  text-align: center;

  h1 {
    margin-top: 11px;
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
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const Stories = styled.section`
  padding: 56px 20px 0;
`

export const StoriesGrid = styled.div`
  margin-inline: auto;
  display: grid;
  max-width: 1200px;
  gap: 24px;

  ${up.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const StoryImg = styled.img`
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

export const StoryBtn = styled.span`
  margin-top: 16px;
  display: inline-flex;
  height: 40px;
  align-items: center;
  border-radius: 12px;
  background-color: #fff;
  padding-inline: 16px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navy};
  ${transition}
`

export const storyCard = css`
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 28px;
  background-color: ${({ theme }) => theme.colors.navy};
  box-shadow: 0 24px 60px 0 #0e11682e;

  ${up.sm} {
    aspect-ratio: 5 / 4;
  }
  ${up.lg} {
    aspect-ratio: 4 / 5;
  }

  ${hover} {
    &:hover ${StoryImg} {
      scale: 1.05;
    }
    &:hover ${StoryBtn} {
      background-color: ${({ theme }) => theme.colors.orange};
      color: #fff;
    }
  }
`

export const StoryLink = styled(Link)`
  ${storyCard}
`
export const StoryDiv = styled.div`
  ${storyCard}
`

export const StoryShade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 45%, rgb(14 17 104 / 0.92) 100%);
`

export const StoryText = styled.div`
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 24px;

  ${up.sm} {
    padding: 32px;
  }

  & > p {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.peach};
  }
  h2 {
    margin-top: 8px;
    letter-spacing: 0.03em;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.36;
    color: #fff;

    ${up.sm} {
      font-size: 24px;
    }
  }
`

export const Testimonials = styled.section`
  padding: 96px 20px 0;
`

export const Filters = styled.div`
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`

export const FilterBtn = styled.button`
  height: 40px;
  border-radius: 9999px;
  border: 1px solid;
  padding-inline: 20px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  ${transition}

  ${({ $active, theme }) =>
    $active
      ? css`
          border-color: ${theme.colors.indigo};
          background-color: ${theme.colors.primarySoft};
          color: ${theme.colors.indigo};
          box-shadow: 0 1px 3px 0 #0e11681a;
        `
      : css`
          border-color: ${theme.colors.line};
          background-color: #fff;
          color: ${theme.colors.navy};
          ${hover} {
            &:hover {
              border-color: ${theme.colors.lineStrong};
            }
          }
        `}
`

export const Masonry = styled.div`
  margin-top: 40px;
  columns: 1;
  gap: 20px;

  ${up.md} {
    columns: 2;
  }
  ${up.lg} {
    columns: 3;
  }
`

export const Card = styled.figure`
  margin-bottom: 20px;
  break-inside: avoid;
  border-radius: 24px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  padding: 24px;
  box-shadow: 0 8px 24px 0 #0e11680f;
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -4px;
      box-shadow: ${({ theme }) => theme.shadows.float};
    }
  }

  blockquote {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.navy};
  }
`

export const Caption = styled.figcaption`
  margin-top: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  padding-top: 20px;

  & > img {
    height: 52px;
    width: 52px;
    flex-shrink: 0;
    border-radius: 9999px;
    object-fit: cover;
  }
  & > div {
    min-width: 0;
  }
  p:nth-child(1) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.navy};
  }
  p:nth-child(2) {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.indigo};

    span:last-child {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  p:nth-child(3) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.muted2};
  }
`

export const NumBadge = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.lavender};
  font-size: 10px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.indigo};
`
