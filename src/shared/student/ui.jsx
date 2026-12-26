// Komponen khusus area siswa.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { mapelStyle } from '@/shared/curriculum'
import { useDb } from '@/shared/store'
import { Badge, ColorIcon, cx, Icon, Progress, Rumbi } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import { clock, dayLabel, num, scoreTone, TUTOR_URL } from './data'
import { useStudent } from './profile'

const MobileBar = styled.div`
  gap: 8px;
  padding-inline: 12px;
  height: 56px;
  top: 0;
  display: flex;
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  background-color: color-mix(in oklab, ${({ theme }) => theme.colors.card} 95%, transparent);
  align-items: center;
  position: sticky;
  z-index: 20;
  ${up.lg} {
    display: none;
  }
  .mobile-back {
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .mobile-back-icon {
    width: 20px;
    height: 20px;
  }
  .mobile-title {
    min-width: 0;
    font-size: 17px;
    flex: 1 1 0%;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .mobile-title.is-alone {
    padding-left: 8px;
  }
`

const PageGrid = styled.div`
  gap: 32px;
  margin-inline: auto;
  padding-inline: 16px;
  padding-bottom: 40px;
  padding-top: 16px;
  max-width: 1192px;
  display: grid;
  ${up.sm} {
    padding-inline: 24px;
  }
  ${up.lg} {
    padding-inline: 32px;
    padding-top: 28px;
  }
  &.has-aside {
    ${up.xl} {
      grid-template-columns: minmax(0, 1fr) 340px;
    }
  }
  .page-main {
    min-width: 0;
  }
  .page-aside {
    gap: 24px;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
`

const HeadingBox = styled.div`
  display: none;
  ${up.lg} {
    display: block;
  }
  .heading-title {
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
  }
  .heading-sub {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const CoinAnchor = styled(Link)`
  gap: 4px;
  padding-right: 8px;
  display: flex;
  font-size: 13px;
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.ink};
  .coin-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.warning};
  }
`

const Tutor = styled.div`
  padding: 20px;
  border-radius: 20px;
  padding-left: 104px;
  background-color: ${({ theme }) => theme.colors.inkSurface};
  overflow: hidden;
  position: relative;
  color: #ffffff;
  .tutor-rumbi {
    height: 92px;
    bottom: 8px;
    left: 12px;
    position: absolute;
  }
  .tutor-title {
    font-weight: 600;
  }
  .tutor-sub {
    margin-top: 4px;
    font-size: 13px;
    color: color-mix(in oklab, #ffffff 75%, transparent);
  }
  .tutor-button {
    border-radius: 18px;
    gap: 8px;
    padding-inline: 16px;
    margin-top: 12px;
    height: 36px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    background-image: linear-gradient(to bottom in oklab, #ff9a4d, #f47a22);
    box-shadow: 0 6px 14px 0 #f7843366;
  }
  .tutor-button-icon {
    width: 16px;
    height: 16px;
  }
`

const Tile = styled.div`
  background-color: ${({ $tone, theme }) => theme.colors[$tone]};
  padding: 16px;
  border-radius: 20px;
  gap: 12px;
  display: flex;
  align-items: center;
  .tile-icon-box {
    border-radius: 16px;
    width: 44px;
    height: 44px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.card};
    place-items: center;
    flex-shrink: 0;
    box-shadow: 0 1px 3px rgba(14, 17, 104, 0.06);
  }
  .tile-text {
    min-width: 0;
    flex: 1 1 0%;
  }
  .tile-value {
    font-size: 19px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
  }
  .tile-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const DeltaBadge = styled.span`
  border-radius: 12px;
  gap: 4px;
  padding-inline: 8px;
  padding-block: 2px;
  display: flex;
  font-size: 12px;
  line-height: ${1 / 0.75};
  background-color: color-mix(in oklab, ${({ theme }) => theme.colors.card} 70%, transparent);
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.successInk};
  .delta-icon {
    width: 12px;
    height: 12px;
  }
`

const StatHead = styled.div`
  margin-bottom: 12px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  .stat-head-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .stat-head-link {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
`

const StatList = styled.div`
  gap: 12px;
  display: grid;
`

const TopUp = styled(Link)`
  border-radius: 16px;
  padding-inline: 12px;
  padding-block: 6px;
  font-size: 13px;
  background-color: ${({ theme }) => theme.colors.card};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 1px 3px 0 #0e11681a;
`

const MotifSvg = styled.svg`
  width: 40px;
  height: 40px;
  stroke: color-mix(in oklab, #ffffff 80%, transparent);
  .motif-dot {
    fill: color-mix(in oklab, #ffffff 80%, transparent);
  }
`

const MotifAa = styled.span`
  font-size: 32px;
  font-weight: 700;
  font-family: 'Times New Roman', Times, 'Liberation Serif', serif;
  color: color-mix(in oklab, #ffffff 55%, transparent);
  line-height: 1;
`

const MotifHello = styled.span`
  border-radius: 9999px;
  padding-inline: 12px;
  height: 28px;
  display: inline-flex;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  background-color: color-mix(in oklab, #ffffff 25%, transparent);
  font-weight: 700;
  align-items: center;
  color: #ffffff;
`

const MotifFormula = styled.span`
  font-size: 17px;
  color: color-mix(in oklab, #ffffff 85%, transparent);
  line-height: 1.25;
`

const CoverBox = styled.div`
  border-radius: 16px;
  isolation: isolate;
  overflow: hidden;
  position: relative;
  color: #ffffff;
  .cover-orb-top {
    border-radius: 9999px;
    width: 160px;
    height: 160px;
    right: calc(32px * -1);
    top: calc(56px * -1);
    z-index: -10;
    position: absolute;
    background-color: color-mix(in oklab, #ffffff 10%, transparent);
  }
  .cover-orb-bottom {
    border-radius: 9999px;
    width: 128px;
    height: 128px;
    bottom: calc(56px * -1);
    left: calc(40px * -1);
    z-index: -10;
    position: absolute;
    background-color: color-mix(in oklab, #000000 10%, transparent);
  }
  .cover-mascot {
    z-index: -10;
    position: absolute;
    user-select: none;
  }
  .cover-mascot.is-small {
    height: 94%;
    max-width: 78%;
    bottom: 0;
    right: 0;
    object-position: bottom;
    object-fit: contain;
  }
  .cover-mascot.is-large {
    height: 88%;
    max-width: 48%;
    bottom: calc(4px * -1);
    right: 4px;
  }
  .cover-body {
    padding: 14px;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .cover-badge {
    border-radius: 10px;
    padding-inline: 8px;
    padding-block: 2px;
    margin-bottom: 6px;
    width: fit-content;
    display: inline-flex;
    font-size: 11px;
    background-color: color-mix(in oklab, #ffffff 22%, transparent);
    font-weight: 600;
  }
  .cover-title {
    max-width: 56%;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.25;
  }
  .cover-motif {
    margin-top: auto;
  }
`

const Thumb = styled.span`
  border-radius: 12px;
  width: 48px;
  height: 48px;
  display: grid;
  overflow: hidden;
  place-items: end;
  flex-shrink: 0;
  .thumb-mascot {
    height: 44px;
    user-select: none;
  }
`

const PickerRow = styled.div`
  gap: 8px;
  padding-bottom: 4px;
  display: flex;
  overflow-x: auto;
  .picker-item {
    display: flex;
    width: 96px;
    flex-shrink: 0;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    border-radius: 16px;
    border-width: 2px;
    padding: 6px 6px 8px;
    ${transition}

    ${up.sm} {
      width: 104px;
    }
  }
  .picker-item.is-on {
    background-color: ${({ theme }) => theme.colors.card};
  }
  .picker-item.is-off {
    border-color: transparent;

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .picker-art {
    border-radius: 12px;
    padding-top: 4px;
    width: 100%;
    display: grid;
    place-items: center;
    position: relative;
  }
  .picker-mascot {
    user-select: none;
  }
  .picker-mascot.is-compact {
    height: 64px;
  }
  .picker-mascot.is-full {
    height: 78px;
  }
  .picker-check {
    border-radius: 9999px;
    width: 20px;
    height: 20px;
    right: 6px;
    top: 6px;
    display: grid;
    position: absolute;
    place-items: center;
    color: #ffffff;
  }
  .picker-check-icon {
    width: 12px;
    height: 12px;
  }
  .picker-name {
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    line-height: 1.25;
  }
`

const MenuBox = styled.div`
  position: relative;
  .menu-button {
    border-radius: 9999px;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .menu-button-icon {
    width: 16px;
    height: 16px;
  }
  .menu-pop {
    padding: 6px;
    border-radius: 16px;
    margin-top: 4px;
    width: 160px;
    right: 0;
    top: 100%;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    position: absolute;
    background-color: ${({ theme }) => theme.colors.card};
    z-index: 20;
    box-shadow: 0 24px 60px 0 #0e11682e;
  }
  .menu-item {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 8px;
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .menu-item-icon {
    width: 16px;
    height: 16px;
  }
`

const PdfItem = styled.div`
  padding-block: 14px;
  .pdf-line {
    gap: 12px;
    display: flex;
    align-items: center;
  }
  .pdf-icon-box {
    border-radius: 12px;
    width: 44px;
    height: 44px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.primary};
  }
  .pdf-icon {
    width: 20px;
    height: 20px;
  }
  .pdf-link {
    min-width: 0;
    flex: 1 1 0%;
  }
  .pdf-title {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .pdf-meta {
    gap: 8px;
    margin-top: 4px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    flex-wrap: wrap;
    align-items: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .pdf-topics {
    gap: 6px;
    margin-top: 10px;
    padding-left: 56px;
    display: flex;
    scrollbar-width: none;
    overflow-x: auto;
  }
  .pdf-topic {
    border-radius: 9999px;
    padding-inline: 10px;
    padding-block: 4px;
    font-size: 11px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    font-weight: 600;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.ink2};
    ${transition};
    ${hover} {
      &:hover {
        border-color: ${({ theme }) => theme.colors.primary};
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
`

const VideoBox = styled.div`
  border-radius: 16px;
  height: 104px;
  background-color: ${({ theme }) => theme.colors.primaryFill};
  isolation: isolate;
  overflow: hidden;
  position: relative;
  color: #ffffff;
  .video-orb {
    border-radius: 9999px;
    width: 112px;
    height: 112px;
    right: calc(24px * -1);
    top: calc(40px * -1);
    z-index: -10;
    position: absolute;
    background-color: color-mix(in oklab, #ffffff 10%, transparent);
  }
  .video-mascot {
    height: 88%;
    bottom: calc(4px * -1);
    right: 4px;
    z-index: -10;
    position: absolute;
    user-select: none;
  }
  .video-tag {
    border-radius: 9px;
    padding-inline: 8px;
    padding-block: 2px;
    left: 10px;
    top: 10px;
    font-size: 10px;
    position: absolute;
    background-color: color-mix(in oklab, #ffffff 22%, transparent);
    font-weight: 600;
  }
  .video-formula {
    bottom: 10px;
    left: 12px;
    font-size: 13px;
    position: absolute;
    color: color-mix(in oklab, #ffffff 85%, transparent);
  }
  .video-play {
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    left: 50%;
    top: 50%;
    display: grid;
    position: absolute;
    background-color: color-mix(in oklab, #ffffff 85%, transparent);
    place-items: center;
    color: ${({ theme }) => theme.colors.primary};
    translate: calc(50% * -1) calc(50% * -1);
    box-shadow:
      0 1px 3px 0 rgb(0 0 0 / 0.1),
      0 1px 2px -1px rgb(0 0 0 / 0.1);
  }
  .video-play-icon {
    margin-left: 2px;
    width: 16px;
    height: 16px;
    fill: currentColor;
  }
  .video-clock {
    border-radius: 6px;
    padding-inline: 6px;
    padding-block: 2px;
    bottom: 8px;
    right: 8px;
    font-size: 11px;
    position: absolute;
    background-color: color-mix(
      in oklab,
      ${({ theme }) => theme.colors.inkSurface} 80%,
      transparent
    );
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .video-progress {
    height: 4px;
    inset-inline: 0;
    bottom: 0;
    position: absolute;
    background-color: color-mix(in oklab, #ffffff 30%, transparent);
  }
  .video-progress-fill {
    height: 4px;
    display: block;
    background-color: ${({ theme }) => theme.colors.accent};
  }
`

const ResultLink = styled(Link)`
  gap: 12px;
  padding-block: 12px;
  display: flex;
  align-items: center;
  ${transition};
  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.sidebar};
    }
  }
  .result-text {
    min-width: 0;
    flex: 1 1 0%;
  }
  .result-title {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .result-date {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .result-score {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
  }
  .result-score.is-success {
    color: ${({ theme }) => theme.colors.success};
  }
  .result-score.is-warning {
    color: ${({ theme }) => theme.colors.warning};
  }
  .result-score.is-destructive {
    color: ${({ theme }) => theme.colors.destructive};
  }
  .result-chevron {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.faint};
  }
`

/**
 * Kerangka halaman siswa: header mobile, isi, dan kolom kanan opsional.
 * back: path tombol kembali; right: aksi di header mobile.
 */
export function StudentPage({ title, back = '/student', right, aside, children }) {
  return (
    <>
      <MobileBar>
        {back && (
          <Link to={back} aria-label="Kembali" className="mobile-back">
            <Icon name="chevron-left" className="mobile-back-icon" />
          </Link>
        )}
        <h1 className={cx('mobile-title', !back && 'is-alone')}>{title}</h1>
        {right}
      </MobileBar>
      <PageGrid className={cx(aside && 'has-aside')}>
        <div className="page-main">{children}</div>
        {aside && <aside className="page-aside">{aside}</aside>}
      </PageGrid>
    </>
  )
}

export const Heading = ({ title, sub, className }) => (
  <HeadingBox className={className}>
    <h1 className="heading-title">{title}</h1>
    {sub && <p className="heading-sub">{sub}</p>}
  </HeadingBox>
)

export const CoinLink = () => {
  const user = useStudent()
  return (
    <CoinAnchor to="/student/plans?tab=coin">
      <Icon name="coins" className="coin-icon" />
      {user.coin} coin
    </CoinAnchor>
  )
}

export const TutorCard = () => (
  <Tutor>
    <Rumbi pose="hai" className="tutor-rumbi" />
    <p className="tutor-title">Bingung sama soal?</p>
    <p className="tutor-sub">Tanya tutor lewat WhatsApp, Senin–Sabtu 08.00–20.00.</p>
    <a href={TUTOR_URL} target="_blank" rel="noreferrer" className="tutor-button">
      <Icon name="message-circle" className="tutor-button-icon" /> Tanya tutor
    </a>
  </Tutor>
)

/** Kotak statistik di kolom kanan. */
export function StatTile({ tone, icon, value, label, extra }) {
  return (
    <Tile $tone={tone}>
      <span className="tile-icon-box">
        <ColorIcon name={icon} tile={false} size={28} />
      </span>
      <div className="tile-text">
        <p className="tile-value">{value}</p>
        <p className="tile-label">{label}</p>
      </div>
      {extra}
    </Tile>
  )
}

export const Delta = ({ value }) =>
  value > 0 ? (
    <DeltaBadge>
      <Icon name="trending-up" className="delta-icon" />
      naik {value}
    </DeltaBadge>
  ) : null

export function StatSection({ title, detail, children }) {
  return (
    <section>
      <StatHead>
        <h2 className="stat-head-title">{title}</h2>
        {detail && (
          <Link to={detail} className="stat-head-link">
            Detail
          </Link>
        )}
      </StatHead>
      <StatList>{children}</StatList>
    </section>
  )
}

/** "Statistik kamu" yang dipakai halaman peringkat, paket, dan profil. */
export function MyStats() {
  const user = useStudent()
  const { rank, totalPoints, quizzesThisMonth } = user.stats
  return (
    <>
      <StatSection title="Statistik kamu" detail="/student/profile/history">
        <StatTile
          tone="accentSoft"
          icon="trophy"
          value={rank ? `#${rank}` : '–'}
          label="Peringkat Daily Quiz"
        />
        <StatTile tone="primarySoft" icon="star" value={num(totalPoints)} label="Total poin" />
        <StatTile
          tone="successSoft"
          icon="check"
          value={quizzesThisMonth}
          label="Quiz selesai bulan ini"
        />
        <StatTile
          tone="cream"
          icon="coin"
          value={user.coin}
          label="Coin"
          extra={<TopUp to="/student/plans?tab=coin">Isi</TopUp>}
        />
      </StatSection>
      <TutorCard />
    </>
  )
}

/* ---------- Sampul mapel ---------- */

const BAB_FORMULA = {
  Pecahan: '$\\f{2}{3} + \\f{1}{4}$',
  Perbandingan: '$3 : 4$',
  Aljabar: '$2(4x - 2y)$',
  'Persamaan Linear': '$2x + 5 = 11$',
  'Persamaan Kuadrat': '$x^2 + 5x + 6 = 0$',
  'Bangun Datar': '$L = \\pi r^2$',
  'Teorema Pythagoras': '$a^2 + b^2 = c^2$',
  Statistika: '$\\f{\\Sigma x}{n}$'
}

function Motif({ mapel, bab }) {
  const { motif } = mapelStyle(mapel)
  if (motif === 'atom' || motif === 'globe')
    return (
      <MotifSvg viewBox="0 0 48 48" fill="none" strokeWidth="2.4">
        {motif === 'atom' ? (
          <>
            <ellipse cx="24" cy="24" rx="20" ry="8" />
            <ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)" />
            <circle cx="24" cy="24" r="3" className="motif-dot" />
          </>
        ) : (
          <>
            <circle cx="24" cy="24" r="18" />
            <path d="M6 24h36M24 6c6 6 6 30 0 36M24 6c-6 6-6 30 0 36" />
          </>
        )}
      </MotifSvg>
    )
  if (motif === 'Aa') return <MotifAa>Aa</MotifAa>
  if (motif === 'Hello!') return <MotifHello>Hello!</MotifHello>
  return (
    <MotifFormula>
      <MathText text={BAB_FORMULA[bab] ?? motif} />
    </MotifFormula>
  )
}

/** Sampul berwarna dengan kostum Rumbi. small: hanya gambar (untuk daftar). */
export function Cover({ mapel, bab, badge, title, small, className }) {
  const style = mapelStyle(mapel)
  return (
    <CoverBox className={className} style={{ background: style.color }}>
      <div className="cover-orb-top" />
      <div className="cover-orb-bottom" />
      <img
        src={`/illustrations/kostum/${style.slug}${small ? '-bust' : ''}.webp`}
        alt=""
        draggable={false}
        className={cx('cover-mascot', small ? 'is-small' : 'is-large')}
      />
      {!small && (
        <div className="cover-body">
          {badge && <span className="cover-badge">{badge}</span>}
          <p className="cover-title">{title}</p>
          <div className="cover-motif">
            <Motif mapel={mapel} bab={bab} />
          </div>
        </div>
      )}
    </CoverBox>
  )
}

/** Kotak kecil berisi kepala Rumbi sesuai mapel. */
export const MapelThumb = ({ mapel }) => (
  <Thumb style={{ background: mapelStyle(mapel).color }}>
    <img
      src={`/illustrations/kostum/${mapelStyle(mapel).slug}-bust.webp`}
      alt=""
      draggable={false}
      className="thumb-mascot"
    />
  </Thumb>
)

/** Pilihan mapel bergambar. Item bisa berupa tautan (to) atau tombol (onSelect). */
export function MapelPicker({ items, value, to, onSelect, compact, className }) {
  return (
    <PickerRow className={className}>
      {items.map((m) => {
        const style = mapelStyle(m)
        const on = m === value
        const c = cx('picker-item', on ? 'is-on' : 'is-off')
        const body = (
          <>
            <span className="picker-art" style={{ background: style.tint }}>
              <img
                src={`/illustrations/kostum/${style.slug}.webp`}
                alt=""
                draggable={false}
                className={cx('picker-mascot', compact ? 'is-compact' : 'is-full')}
              />
              {on && (
                <span className="picker-check" style={{ background: style.color }}>
                  <Icon name="check" className="picker-check-icon" sw={3.5} />
                </span>
              )}
            </span>
            <span
              className="picker-name"
              style={{
                color: on
                  ? style.slug === 'matematika'
                    ? 'var(--c-subjectIndigo)'
                    : style.color
                  : 'var(--c-ink)'
              }}
            >
              {m}
            </span>
          </>
        )
        const border = on ? { borderColor: style.color } : undefined
        return to ? (
          <Link key={m} to={to(m)} preventScrollReset className={c} style={border}>
            {body}
          </Link>
        ) : (
          <button
            key={m}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect(m)}
            className={c}
            style={border}
          >
            {body}
          </button>
        )
      })}
    </PickerRow>
  )
}

/* ---------- PDF ---------- */

const STATE = {
  dibuka: ['success', 'eye', 'Dibuka'],
  selesai: ['success', 'eye', 'Selesai'],
  belum: ['secondary', null, 'Belum dibuka'],
  terkunci: ['warning', 'lock', 'Di luar paket']
}

export function PdfMenu({ material, onDownload }) {
  const [open, setOpen] = useState(false)
  return (
    <MenuBox onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button
        type="button"
        aria-label="Opsi PDF"
        onClick={() => setOpen((o) => !o)}
        className="menu-button"
      >
        <Icon name="ellipsis-vertical" className="menu-button-icon" />
      </button>
      {open && (
        <div className="menu-pop">
          <Link to={`/student/modules/${material.id}`} className="menu-item">
            <Icon name="eye" className="menu-item-icon" /> Buka
          </Link>
          <button
            type="button"
            className="menu-item"
            onClick={() => {
              setOpen(false)
              onDownload(material)
            }}
          >
            <Icon name="download" className="menu-item-icon" /> Unduh
          </button>
        </div>
      )}
    </MenuBox>
  )
}

export function PdfRow({ material: m, showGrade, topics, onDownload }) {
  const [variant, icon, label] = STATE[m.locked ? 'terkunci' : m.state]
  const href = m.locked ? '/student/plans' : `/student/modules/${m.id}`
  return (
    <PdfItem>
      <div className="pdf-line">
        <span className="pdf-icon-box">
          <Icon name="file-text" className="pdf-icon" />
        </span>
        <Link to={href} className="pdf-link">
          <p className="pdf-title">{m.title}</p>
          <div className="pdf-meta">
            <span>{m.pages} hlm</span>
            {showGrade && <span>· Kelas {m.kelas}</span>}
            <Badge variant={variant}>
              {icon && <Icon name={icon} />}
              {label}
            </Badge>
            {m.downloaded && (
              <Badge variant="info">
                <Icon name="download" />
                Diunduh
              </Badge>
            )}
          </div>
        </Link>
        {!m.locked && <PdfMenu material={m} onDownload={onDownload} />}
      </div>
      {topics && (
        <div className="pdf-topics" aria-label={`Topik di ${m.title}`}>
          {topics.map(([name, page]) => (
            <Link key={name} to={`/student/modules/${m.id}?hal=${page}`} className="pdf-topic">
              {name}
            </Link>
          ))}
        </div>
      )}
    </PdfItem>
  )
}

/* ---------- Video & hasil ---------- */

const THUMB_FORMULA = {
  Penjumlahan: '$\\f{2}{3} + \\f{1}{4}$',
  Pengurangan: '$85 - 37$',
  Perkalian: '$12 \\times 11$',
  Pembagian: '$144 \\div 12$',
  'Soal cerita': '$? + 7 = 15$'
}

export function VideoThumb({ kind, seconds, progress, className }) {
  return (
    <VideoBox className={className}>
      <div className="video-orb" />
      <img
        src="/illustrations/kostum/matematika.webp"
        alt=""
        draggable={false}
        className="video-mascot"
      />
      <span className="video-tag">RUMATH</span>
      <span className="video-formula">
        <MathText text={THUMB_FORMULA[kind] ?? THUMB_FORMULA.Penjumlahan} />
      </span>
      <span className="video-play">
        <Icon name="play" className="video-play-icon" />
      </span>
      <span className="video-clock">{clock(seconds)}</span>
      {progress > 0 && (
        <span className="video-progress">
          <span className="video-progress-fill" style={{ width: `${Math.min(100, progress)}%` }} />
        </span>
      )}
    </VideoBox>
  )
}

/** Video RUMATH yang dipublish, digabung dengan progres siswa. */
export function useVideos() {
  const videos = useDb('videos')
  const progress = useDb('sVideoProgress')
  return videos
    .filter((v) => v.status === 'Publish')
    .map((v) => {
      const p = progress[v.id] ?? {}
      const total = v.detail?.durationSec ?? 300
      return {
        id: v.id,
        title: v.title,
        kind: v.kind,
        total,
        position: v.detail?.position ?? 1,
        description: v.detail?.description ?? '',
        url: v.detail?.url ?? '',
        seconds: p.seconds ?? 0,
        done: Boolean(p.done),
        saved: Boolean(p.saved),
        percent: p.done ? 100 : ((p.seconds ?? 0) / total) * 100
      }
    })
    .sort((a, b) => a.position - b.position)
}

const subjectOf = (title) => {
  const bab = title.split(' · ')[0]
  const IPA = [
    'Gaya dan Hukum Newton',
    'Gerak Lurus',
    'Listrik',
    'Sistem Pencernaan',
    'Sel dan Jaringan',
    'Zat dan Wujudnya'
  ]
  const BIN = ['Teks Narasi', 'Teks Eksposisi', 'Teks Deskripsi', 'Kalimat Efektif']
  const BIG = ['Simple Present Tense', 'Simple Past Tense', 'Descriptive Text', 'Recount Text']
  const IPS = ['Peta dan Letak Indonesia', 'Kerajaan Hindu-Buddha', 'Kegiatan Ekonomi']
  return IPA.includes(bab)
    ? 'IPA'
    : BIN.includes(bab)
      ? 'B. Indonesia'
      : BIG.includes(bab)
        ? 'B. Inggris'
        : IPS.includes(bab)
          ? 'IPS'
          : 'Matematika'
}

export function ResultRow({ result: r }) {
  const title = r.title.replace(/^RUMATH · /, '')
  return (
    <ResultLink to={`/student/results/${r.id}`}>
      <MapelThumb mapel={r.type === 'rumath' ? 'Matematika' : (r.mapel ?? subjectOf(r.title))} />
      <div className="result-text">
        <p className="result-title">{title}</p>
        <p className="result-date">
          {dayLabel(r.date)}
          {r.stats.poin > 0 && ` · +${r.stats.poin} poin`}
        </p>
      </div>
      <span className={cx('result-score', `is-${scoreTone(r.score)}`)}>{r.score}</span>
      <Icon name="chevron-right" className="result-chevron" />
    </ResultLink>
  )
}

export const Bar = ({ value, color, className }) => (
  <Progress value={value} color={color ?? 'var(--c-primaryFill)'} className={className} />
)
