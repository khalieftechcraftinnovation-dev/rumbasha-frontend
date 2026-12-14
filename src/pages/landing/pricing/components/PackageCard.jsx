import styled, { css } from 'styled-components'

import { WA_URL } from '@/content/common'
import { PRICING_UI } from '@/content/pricing'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

export function CheckIcon({ light = false }) {
  return (
    <svg viewBox="0 0 20 20" style={{ height: 24, width: 24, flexShrink: 0 }} aria-hidden>
      <circle cx="10" cy="10" r="9.5" fill={light ? '#ffffff' : '#13a65a'} />
      <path
        d="M5.8 10.3l2.8 2.8 5.6-5.8"
        fill="none"
        stroke={light ? '#3f4197' : '#ffffff'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DashIcon() {
  return (
    <svg viewBox="0 0 20 20" style={{ height: 24, width: 24, flexShrink: 0 }} aria-hidden>
      <circle cx="10" cy="10" r="9.5" fill="#e4e6f5" />
      <path d="M6.5 10h7" stroke="#7d80a8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

const Card = styled.div`
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: 24px;
  padding: 32px;
  transition: box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  ${({ $featured, theme }) =>
    $featured
      ? css`
          background: linear-gradient(160deg, #3f4197, #0e1168);
          color: #fff;
          box-shadow: 0 24px 60px rgb(14 17 104 / 0.35);

          ${up.md} {
            margin-top: -20px;
            padding-bottom: 48px;
          }
        `
      : css`
          background-color: #fff;
          color: ${theme.colors.navy};
          box-shadow: ${theme.shadows.card};

          ${hover} {
            &:hover {
              box-shadow: ${theme.shadows.float};
            }
          }
        `}

  & > * {
    position: relative;
  }
`

const Halo = styled.div`
  position: absolute !important;
  right: -64px;
  top: -64px;
  height: 224px;
  width: 224px;
  border-radius: 9999px;
  background-color: rgb(255 255 255 / 0.06);
`

const Badge = styled.span`
  margin-bottom: 12px;
  display: inline-flex;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.orange};
  padding: 4px 14px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
`

const Name = styled.h3`
  font-size: 24px;
  line-height: ${2 / 1.5};
  font-weight: 700;
`

const Desc = styled.p`
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.5;
  color: ${({ $featured, theme }) => ($featured ? 'rgb(255 255 255 / 0.8)' : theme.colors.muted)};
`

const Meta = styled.p`
  margin-top: 12px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ $featured, theme }) => ($featured ? 'rgb(255 255 255 / 0.7)' : theme.colors.muted2)};
`

const Price = styled.p`
  margin-top: 16px;
  display: flex;
  align-items: baseline;
  gap: 4px;

  span:first-child {
    font-size: 32px;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: ${({ $featured, theme }) => ($featured ? '#fff' : theme.colors.navy)};
  }
  span:last-child {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ $featured, theme }) => ($featured ? 'rgb(255 255 255 / 0.7)' : theme.colors.muted)};
  }
`

const Cta = styled.a`
  margin-top: 20px;
  display: flex;
  height: 48px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  ${transition}

  ${({ $featured, theme }) =>
    $featured
      ? css`
          background-color: ${theme.colors.orange};
          color: #fff;
          box-shadow: ${theme.shadows.cta};
          ${hover} {
            &:hover {
              background-color: ${theme.colors.orangeHover};
            }
          }
        `
      : css`
          border: 1.5px solid ${theme.colors.indigo};
          color: ${theme.colors.indigo};
          ${hover} {
            &:hover {
              background-color: ${theme.colors.indigo};
              color: #fff;
            }
          }
        `}

  ${hover} {
    &:hover {
      translate: 0 -2px;
    }
  }
`

const Contents = styled.div`
  margin-top: 28px;
  border-top: 1px solid
    ${({ $featured, theme }) => ($featured ? 'rgb(255 255 255 / 0.15)' : theme.colors.line)};
  padding-top: 20px;

  & > p {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${({ $featured, theme }) => ($featured ? theme.colors.peach : theme.colors.orange)};
  }
  ul {
    margin-top: 16px;
  }
  li:not(:last-child) {
    margin-bottom: 12px;
  }
`

const Feature = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  color: ${({ $ok, $featured, theme }) => (!$ok ? '#a9abc4' : $featured ? '#fff' : theme.colors.navy)};
`

export default function PackageCard({ paket, featured }) {
  const { l } = useLocalized()
  return (
    <Card $featured={featured}>
      {featured && (
        <>
          <Halo aria-hidden />
          <Badge>{l(PRICING_UI.featured)}</Badge>
        </>
      )}
      <Name>{l(paket.name)}</Name>
      <Desc $featured={featured}>{l(paket.desc)}</Desc>
      <Meta $featured={featured}>{l(paket.meta)}</Meta>
      {paket.price && (
        <Price $featured={featured}>
          <span>{paket.price}</span>
          <span>{l(PRICING_UI.perMonth)}</span>
        </Price>
      )}
      <Cta href={WA_URL} target="_blank" rel="noreferrer" $featured={featured}>
        {l(paket.cta)}
      </Cta>
      <Contents $featured={featured}>
        <p>{l(PRICING_UI.contents)}</p>
        <ul>
          {paket.features.map(([label, ok]) => (
            <Feature key={label.id} $ok={ok} $featured={featured}>
              {ok ? <CheckIcon light={featured} /> : <DashIcon />}
              {l(label)}
            </Feature>
          ))}
        </ul>
      </Contents>
    </Card>
  )
}
