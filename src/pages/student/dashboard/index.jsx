import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { mapelStyle } from '@/shared/curriculum'
import { useDb } from '@/shared/store'
import { markDownloaded } from '@/shared/student/actions'
import {
  babGroups,
  dayLabel,
  daysUntil,
  num,
  recentModules,
  STATIC,
  useMaterials
} from '@/shared/student/data'
import { printMaterial } from '@/shared/student/print'
import { useStudent } from '@/shared/student/profile'
import { Bar, Cover, TutorCard } from '@/shared/student/ui'
import { Avatar, Button, ColorIcon, cx, Icon, Logo, Rumbi, SectionHead } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import RankCard from './components/RankCard'

const Wrapper = styled.div`
  .top-bar {
    padding-inline: 16px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    ${up.lg} {
      display: none;
    }
  }
  .top-actions {
    gap: 8px;
    display: flex;
    align-items: center;
  }
  .coin-pill {
    border-radius: 9999px;
    gap: 6px;
    padding-inline: 12px;
    height: 36px;
    display: flex;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.cream};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .coin-art {
    width: 20px;
    height: 20px;
  }
  .bell {
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    position: relative;
  }
  .bell-art {
    width: 28px;
    height: 28px;
  }
  .bell-dot-mark {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
    right: 10px;
    top: 8px;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.accent};
  }
  .top-avatar {
    width: 40px;
    height: 40px;
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.accentSoft};
  }
  .home-grid {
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
    ${up.xl} {
      grid-template-columns: minmax(0, 1fr) 340px;
    }
  }
  .home-main {
    min-width: 0;
  }
  .announce {
    border-radius: 16px;
    gap: 12px;
    padding-inline: 16px;
    padding-block: 12px;
    margin-bottom: 24px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.accentSoft};
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${transition};
    ${hover} {
      &:hover {
        filter: brightness(0.98);
      }
    }
  }
  .announce-icon {
    border-radius: 9999px;
    width: 36px;
    height: 36px;
    display: grid;
    background-color: #ffffff;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accent};
  }
  .announce-svg {
    width: 16px;
    height: 16px;
  }
  .hello {
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
    line-height: 1.25;
  }
  .hello-sub {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .minis {
    gap: 10px;
    margin-top: 20px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    ${up.sm} {
      gap: 12px;
    }
    ${up.lg} {
      display: none;
    }
  }
  .mini {
    padding: 12px;
    border-radius: 18px;
    gap: 8px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .mini-art-box {
    border-radius: 12px;
    width: 36px;
    height: 36px;
    display: grid;
    background-color: #ffffff;
    place-items: center;
    flex-shrink: 0;
    box-shadow: 0 1px 3px rgba(14, 17, 104, 0.06);
  }
  .mini-art {
    width: 24px;
    height: 24px;
  }
  .mini-body {
    min-width: 0;
    width: 100%;
  }
  .mini-value {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.25;
  }
  .mini-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .continue {
    margin-top: 28px;
  }
  .continue-card {
    padding: 12px;
    gap: 16px;
    display: flex;
    flex-direction: column;
    ${up.sm} {
      flex-direction: row;
    }
  }
  .continue-cover {
    height: 148px;
    ${up.sm} {
      width: 232px;
    }
  }
  .continue-body {
    padding-inline: 4px;
    padding-bottom: 4px;
    min-width: 0;
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
    ${up.sm} {
      padding-block: 4px;
    }
  }
  .continue-tag {
    border-radius: 12px;
    padding-inline: 10px;
    padding-block: 2px;
    width: fit-content;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.primarySoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
  .continue-title {
    margin-top: 8px;
    font-size: 19px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
  }
  .continue-crumb {
    margin-top: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .continue-meta {
    margin-top: 12px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    align-items: center;
    justify-content: space-between;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .continue-percent {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .continue-bar {
    margin-top: 6px;
  }
  .continue-actions {
    gap: 8px;
    margin-top: 16px;
    display: flex;
    align-items: center;
  }
  .recommend {
    margin-top: 32px;
  }
  .recommend-list {
    margin-inline: calc(16px * -1);
    gap: 16px;
    padding-inline: 16px;
    padding-bottom: 8px;
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    ${up.sm} {
      margin-inline: 0;
      padding-inline: 0;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      overflow: visible;
    }
  }
  .recommend-card {
    padding: 10px;
    width: 260px;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    scroll-snap-align: start;
    ${up.sm} {
      width: auto;
    }
  }
  .recommend-cover {
    height: 128px;
  }
  .recommend-body {
    padding-inline: 6px;
    padding-bottom: 4px;
    padding-top: 12px;
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
  }
  .recommend-meta {
    gap: 12px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    align-items: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .recommend-item {
    gap: 4px;
    display: inline-flex;
    align-items: center;
  }
  .recommend-icon {
    width: 14px;
    height: 14px;
  }
  .recommend-row {
    margin-top: 12px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    justify-content: space-between;
  }
  .recommend-row-label {
    color: ${({ theme }) => theme.colors.subtle};
  }
  .recommend-row-value {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .recommend-bar {
    margin-top: 6px;
  }
  .recommend-button {
    margin-top: 12px;
    width: 100%;
  }
  .shortcuts {
    margin-top: 32px;
  }
  .shortcut-grid {
    gap: 12px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    ${up.sm} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .shortcut {
    padding: 12px;
    border-radius: 16px;
    gap: 12px;
    min-height: 72px;
    display: flex;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: #ffffff;
    align-items: center;
    position: relative;
    ${transition};
    box-shadow: 0 2px 10px rgba(14, 17, 104, 0.05);
    ${hover} {
      &:hover {
        translate: 0 calc(2px * -1);
        box-shadow: 0 6px 16px rgba(14, 17, 104, 0.08);
      }
    }
    ${up.sm} {
      padding: 16px;
      min-height: 80px;
    }
  }
  .shortcut-art {
    width: 44px;
    height: 44px;
    ${up.sm} {
      width: 48px;
      height: 48px;
    }
  }
  .shortcut-label {
    min-width: 0;
    font-size: 14px;
    line-height: 1.25;
    flex: 1 1 0%;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
    ${up.sm} {
      font-size: 15px;
    }
  }
  .shortcut-note {
    right: 10px;
    top: 8px;
    font-size: 10px;
    position: absolute;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .offer {
    padding: 24px;
    border-radius: 22px;
    margin-top: 32px;
    display: block;
    overflow: hidden;
    position: relative;
    color: #ffffff;
    background-image: linear-gradient(to bottom right in oklab, #3f4197, #0e1168);
    box-shadow: 0 6px 14px 0 #f7843366;
  }
  .offer-ring {
    border-radius: 9999px;
    height: 160px;
    width: 160px;
    right: calc(40px * -1);
    top: calc(48px * -1);
    position: absolute;
    background-color: color-mix(in oklab, #ffffff 7.000000000000001%, transparent);
  }
  .offer-glow {
    border-radius: 9999px;
    height: 120px;
    width: 120px;
    bottom: 12px;
    right: 8px;
    position: absolute;
    background-color: color-mix(in oklab, #ff9a4d 30%, transparent);
    filter: blur(40px);
    ${up.sm} {
      right: 32px;
    }
  }
  .offer-dot {
    border-radius: 9999px;
    height: 12px;
    width: 12px;
    right: 38%;
    top: 16px;
    position: absolute;
    background-color: #ffad44;
  }
  .offer-kicker {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: color-mix(in oklab, #ffffff 85%, transparent);
  }
  .offer-title {
    margin-top: 4px;
    max-width: 62%;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.375;
  }
  .offer-cta {
    border-radius: 18px;
    padding-inline: 16px;
    margin-top: 16px;
    height: 36px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: #ff9a4d;
    font-weight: 600;
    align-items: center;
    color: #ffffff;
  }
  .offer-rumbi {
    height: 150px;
    bottom: 0;
    right: 12px;
    position: absolute;
    ${up.sm} {
      height: 170px;
      right: 40px;
    }
  }
  .home-aside {
    gap: 24px;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .plan-title {
    margin-bottom: 12px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .plan-card {
    padding: 20px;
  }
  .plan-row {
    gap: 12px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .plan-name {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .plan-until {
    margin-top: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .plan-extend {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
  .plan-bar {
    margin-top: 16px;
  }

  .mini.tile-accent {
    background-color: ${({ theme }) => theme.colors.accentSoft};
  }
  .mini.tile-primary {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .mini.tile-cream {
    background-color: ${({ theme }) => theme.colors.cream};
  }
`

const MENU = [
  ['/student/modules', 'Modul', 'modul'],
  ['/student/daily-quiz', 'Daily Quiz', 'daily', '2x gratis'],
  ['/student/exams', 'Uji Kom & Tryout', 'ujikom'],
  ['/student/rumath', 'RUMATH', 'rumath'],
  ['/student/plans', 'Paket', 'paket'],
  ['/student/plans?tab=coin', 'Top-up Coin', 'coin']
]

export default function Home() {
  const user = useStudent()
  const history = useDb('sHistory')
  const unread = useDb('sNotifications').filter((n) => n.unread).length
  const materials = useMaterials()
  const groups = babGroups(materials)
  const last = recentModules(materials, history)[0] ?? materials[0]
  const days = user.daysLeft ?? (user.planUntil ? daysUntil(user.planUntil) : 0)

  const recommended = STATIC.recommended
    .map((r) => {
      const params = new URLSearchParams(r.href.split('?')[1])
      const group = groups.find((g) => g.bab === params.get('bab'))
      return group && { ...group, href: r.href, quiz: r.meta[1] }
    })
    .filter(Boolean)

  const download = (m) => {
    markDownloaded(m.id)
    printMaterial(m)
  }

  return (
    <Wrapper className="page-content">
      <div className="top-bar">
        <Logo to="/student" width={92} />
        <div className="top-actions">
          <Link to="/student/plans" aria-label="Paket & Coin" className="coin-pill">
            <ColorIcon name="coin" tile={false} className="coin-art" />
            {user.coin}
          </Link>
          <Link to="/student/notifications" aria-label="Notifikasi" className="bell">
            <ColorIcon name="bell" tile={false} className="bell-art" />
            {unread > 0 && <span className="bell-dot-mark" />}
          </Link>
          <Link to="/student/profile" aria-label="Profil">
            <Avatar n={user.avatar} src={user.photo} className="top-avatar" />
          </Link>
        </div>
      </div>
      <div className="home-grid">
        <div className="home-main">
          <Link to={STATIC.announcement.href} className="announce">
            <span className="announce-icon">
              <Icon name="megaphone" className="announce-svg" />
            </span>
            {STATIC.announcement.text}
          </Link>
          <h1 className="hello">Halo, {user.name.split(' ')[0]}</h1>
          <p className="hello-sub">
            {user.grade && `Kelas ${user.grade}`}
            {user.target && ` · target ${user.target}`}
          </p>
          <div className="minis">
            {[
              ['tile-accent', 'trophy', user.stats.rank ? `#${user.stats.rank}` : '–', 'Peringkat'],
              ['tile-primary', 'star', num(user.stats.totalPoints), 'Poin'],
              ['tile-cream', 'coin', user.coin, 'Coin']
            ].map(([tone, icon, value, label]) => (
              <div key={label} className={cx('mini', tone)}>
                <span className="mini-art-box">
                  <ColorIcon name={icon} tile={false} className="mini-art" />
                </span>
                <div className="mini-body">
                  <p className="mini-value">{value}</p>
                  <p className="mini-label">{label}</p>
                </div>
              </div>
            ))}
          </div>

          {last && (
            <section className="continue">
              <SectionHead
                title="Lanjutkan belajar"
                action={<Link to="/student/modules">Lihat semua</Link>}
              />
              <Card className="continue-card">
                <Cover
                  mapel={last.mapel}
                  bab={last.bab}
                  badge={`Bab · ${last.bidang}`}
                  title={last.bab}
                  className="continue-cover"
                />
                <div className="continue-body">
                  <span className="continue-tag">
                    {last.openedAt
                      ? `Terakhir dibuka · ${dayLabel(last.openedAt)}`
                      : 'Mulai dari sini'}
                  </span>
                  <p className="continue-title">{last.title}</p>
                  <p className="continue-crumb">
                    {last.mapel} › {last.bidang} › {last.bab}
                  </p>
                  <div className="continue-meta">
                    <span>
                      Hal. {last.state === 'selesai' ? last.pages : last.page} dari {last.pages}
                    </span>
                    <span className="continue-percent">
                      {Math.round(
                        ((last.state === 'selesai' ? last.pages : last.page) / last.pages) * 100
                      )}
                      %
                    </span>
                  </div>
                  <Bar
                    value={((last.state === 'selesai' ? last.pages : last.page) / last.pages) * 100}
                    className="continue-bar"
                  />
                  <div className="continue-actions">
                    <Button to={`/student/modules/${last.id}?hal=${last.page}`}>
                      Lanjut baca <Icon name="arrow-right" />
                    </Button>
                    <Button variant="ghost" onClick={() => download(last)}>
                      <Icon name="download" /> Unduh
                    </Button>
                  </div>
                </div>
              </Card>
            </section>
          )}

          <section className="recommend">
            <SectionHead
              title="Rekomendasi buatmu"
              sub="Dipilih dari nilai Daily Quiz terakhirmu"
              action={<Link to="/student/modules">Lihat semua</Link>}
            />
            <div className="recommend-list">
              {recommended.map((g) => (
                <Card key={g.bab} className="recommend-card">
                  <Cover
                    mapel={g.mapel}
                    bab={g.bab}
                    badge={g.mapel}
                    title={g.bab}
                    className="recommend-cover"
                  />
                  <div className="recommend-body">
                    <p className="recommend-meta">
                      <span className="recommend-item">
                        <Icon name="file-text" className="recommend-icon" />
                        {g.list.length} PDF
                      </span>
                      <span className="recommend-item">
                        <Icon name={g.quiz[0]} className="recommend-icon" />
                        {g.quiz[1]}
                      </span>
                    </p>
                    <div className="recommend-row">
                      <span className="recommend-row-label">Progres</span>
                      <span className="recommend-row-value">{Math.round(g.percent)}%</span>
                    </div>
                    <Bar
                      value={g.percent}
                      color={mapelStyle(g.mapel).color}
                      className="recommend-bar"
                    />
                    <Button variant="secondary" to={g.href} className="recommend-button">
                      {g.opened ? 'Lanjutkan' : 'Mulai belajar'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section className="shortcuts">
            <SectionHead title="Menu" />
            <div className="shortcut-grid">
              {MENU.map(([to, label, icon, note]) => (
                <Link key={to} to={to} className="shortcut">
                  <ColorIcon name={icon} className="shortcut-art" />
                  <span className="shortcut-label">{label}</span>
                  {note && <span className="shortcut-note">{note}</span>}
                </Link>
              ))}
            </div>
          </section>

          <Link to="/student/plans" className="offer">
            <span className="offer-ring" />
            <span className="offer-glow" />
            <span className="offer-dot" />
            <p className="offer-kicker">Promo November</p>
            <p className="offer-title">Diskon 30% Paket Intensif Masuk SMA</p>
            <span className="offer-cta">Lihat promo</span>
            <Rumbi pose="koin" bust className="offer-rumbi" />
          </Link>
        </div>

        <aside className="home-aside">
          <RankCard />
          <section>
            <h2 className="plan-title">Paket kamu</h2>
            <Card className="plan-card">
              <div className="plan-row">
                <div>
                  <p className="plan-name">{user.package || 'Belum ada paket'}</p>
                  {user.planUntil && (
                    <p className="plan-until">
                      Aktif s/d {dayLabel(user.planUntil, true)} · {days} hari lagi
                    </p>
                  )}
                </div>
                <Link to="/student/plans" className="plan-extend">
                  Perpanjang
                </Link>
              </div>
              <Bar
                value={Math.min(100, (days / 180) * 100)}
                color="var(--color-success, #16a34a)"
                className="plan-bar"
              />
            </Card>
          </section>
          <TutorCard />
        </aside>
      </div>
    </Wrapper>
  )
}
