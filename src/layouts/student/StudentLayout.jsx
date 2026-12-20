// Kerangka area siswa: sidebar, header desktop, dan navigasi bawah mobile.
import '@/shared/student/data'

import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import ErrorBoundary from '@/components/common/ErrorBoundary'
import UserMenu from '@/layouts/UserMenu'
import { useDb } from '@/shared/store'
import { StudentProfileProvider, useStudent } from '@/shared/student/profile'
import { Button, ColorIcon, cx, Icon, Logo, Rumbi } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const NavRow = styled(Link)`
  border-radius: 16px;
  gap: 12px;
  padding-inline: 8px;
  height: 48px;
  display: flex;
  font-size: 15px;
  align-items: center;
  position: relative;
  ${transition};
  &.is-active {
    background-color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(63, 65, 151, 0.28);
  }
  &.is-idle {
    color: ${({ theme }) => theme.colors.ink2};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
        color: ${({ theme }) => theme.colors.ink};
      }
    }
  }
  .nav-icon {
    border-radius: 12px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .nav-icon.is-active {
    background-color: #ffffff;
  }
  .nav-label {
    flex: 1 1 0%;
  }
  .nav-count {
    border-radius: 9999px;
    padding-inline: 4px;
    height: 20px;
    min-width: 20px;
    display: grid;
    font-size: 11px;
    font-weight: 600;
    place-items: center;
  }
  .nav-count.is-active {
    background-color: #ffffff;
    color: ${({ theme }) => theme.colors.primary};
  }
  .nav-count.is-idle {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.accentInk};
  }
`

const TopHeader = styled.header`
  gap: 24px;
  padding-inline: 32px;
  height: 88px;
  top: 0;
  display: none;
  border-bottom-width: 1px;
  border-color: ${({ theme }) => theme.colors.appBorder};
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  background-color: color-mix(in oklab, #ffffff 90%, transparent);
  align-items: center;
  position: sticky;
  z-index: 20;
  ${up.lg} {
    display: flex;
  }
  .search-form {
    max-width: 480px;
    width: 100%;
    position: relative;
  }
  .search-icon {
    width: 18px;
    height: 18px;
    left: 16px;
    top: 50%;
    position: absolute;
    color: ${({ theme }) => theme.colors.subtle};
    translate: 0 calc(50% * -1);
  }
  .search-input {
    border-radius: 22px;
    padding-left: 44px;
    padding-right: 16px;
    height: 44px;
    width: 100%;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.surface};
    outline-style: none;
    color: ${({ theme }) => theme.colors.ink};
    &:focus {
      box-shadow: 0 0 0 2px
        color-mix(in oklab, ${({ theme }) => theme.colors.primary} 25%, transparent);
    }
    &::placeholder {
      color: ${({ theme }) => theme.colors.subtle};
    }
  }
  .header-actions {
    gap: 20px;
    margin-left: auto;
    display: flex;
    align-items: center;
  }
  .bell-link {
    border-radius: 9999px;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    position: relative;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .bell-dot {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
    right: 8px;
    top: 8px;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 2px #ffffff;
  }
`

const Wrapper = styled.div`
  background-color: #ffffff;
  min-height: 100dvh;
  ${up.lg} {
    padding-left: 248px;
  }
  .content {
    padding-bottom: 96px;
    ${up.lg} {
      padding-bottom: 0;
    }
  }
  .pending {
    gap: 12px;
    padding-inline: 16px;
    padding-block: 12px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.accentSoft};
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${up.sm} {
      padding-inline: 32px;
    }
  }
  .pending-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accent};
  }
  .pending-title {
    min-width: 0;
    flex: 1 1 0%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .pending-action {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accentInk};
  }
`

const Sidebar = styled.aside`
  padding-inline: 16px;
  padding-bottom: 16px;
  padding-top: 24px;
  width: 248px;
  inset-block: 0;
  left: 0;
  display: none;
  border-right-width: 1px;
  border-color: ${({ theme }) => theme.colors.appBorder};
  background-color: #ffffff;
  position: fixed;
  flex-direction: column;
  z-index: 30;
  ${up.lg} {
    display: flex;
  }
  .side-logo {
    padding-inline: 8px;
    margin-bottom: 28px;
  }
  .side-scroll {
    min-height: 0;
    flex: 1 1 0%;
    overflow-y: auto;
  }
  .side-nav {
    gap: 4px;
    display: flex;
    flex-direction: column;
  }
  .side-divider {
    margin-inline: 14px;
    margin-block: 12px;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.appBorder};
  }
  .promo {
    padding: 16px;
    border-radius: 20px;
    margin-top: 16px;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    overflow: hidden;
    position: relative;
  }
  .promo-title {
    max-width: 130px;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
  }
  .promo-sub {
    margin-top: 8px;
    max-width: 130px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .promo-button {
    margin-top: 12px;
  }
  .promo-rumbi {
    height: 88px;
    bottom: calc(4px * -1);
    right: calc(8px * -1);
    position: absolute;
  }
`

const BottomNav = styled.nav`
  padding-bottom: env(safe-area-inset-bottom);
  inset-inline: 0;
  bottom: 0;
  border-top-width: 1px;
  border-color: ${({ theme }) => theme.colors.appBorder};
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  background-color: color-mix(in oklab, #ffffff 95%, transparent);
  position: fixed;
  z-index: 40;
  ${up.lg} {
    display: none;
  }
  .bottom-grid {
    margin-inline: auto;
    max-width: 520px;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  .tab {
    gap: 4px;
    padding-block: 8px;
    display: flex;
    font-size: 11px;
    flex-direction: column;
    align-items: center;
    position: relative;
  }
  .tab.is-on {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary};
  }
  .tab.is-off {
    color: ${({ theme }) => theme.colors.subtle};
  }
  .tab-marker {
    border-bottom-left-radius: 9999px;
    border-bottom-right-radius: 9999px;
    height: 3px;
    inset-inline: 20px;
    top: 0;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primary};
  }
  .tab-icon {
    border-radius: 9999px;
    height: 32px;
    width: 48px;
    display: grid;
    place-items: center;
    ${transition};
  }
  .tab-icon.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .tab-icon.is-off {
    filter: grayscale(0.6);
    opacity: 0.6;
  }
`

const MAIN = [
  ['/student', 'Beranda', 'home'],
  ['/student/modules', 'Modul', 'modul'],
  ['/student/daily-quiz', 'Daily Quiz', 'daily'],
  ['/student/exams', 'Uji Kom & Tryout', 'ujikom'],
  ['/student/rumath', 'RUMATH', 'rumath'],
  ['/student/leaderboard', 'Peringkat', 'trophy']
]
const ACCOUNT = [
  ['/student/plans', 'Paket & Coin', 'paket'],
  ['/student/notifications', 'Notifikasi', 'bell'],
  ['/student/profile', 'Profil', 'profil']
]
const TABS = [
  ['/student', 'Beranda', 'home'],
  ['/student/modules', 'Belajar', 'modul'],
  ['/student/daily-quiz', 'Quiz', 'daily'],
  ['/student/leaderboard', 'Peringkat', 'trophy'],
  ['/student/profile', 'Profil', 'profil']
]
const QUIZ_PATHS = ['/student/daily-quiz', '/student/exams', '/student/rumath']

const isActive = (path, href) => (href === '/student' ? path === href : path.startsWith(href))

function NavItem({ item: [href, label, icon], active, badge }) {
  return (
    <NavRow
      to={href}
      aria-current={active ? 'page' : undefined}
      className={cx(active ? 'is-active' : 'is-idle')}
    >
      <span className={cx('nav-icon', active && 'is-active')}>
        <ColorIcon name={icon} tile={false} size={26} />
      </span>
      <span className="nav-label">{label}</span>
      {badge > 0 && (
        <span className={cx('nav-count', active ? 'is-active' : 'is-idle')}>{badge}</span>
      )}
    </NavRow>
  )
}

function Header({ unread }) {
  const user = useStudent()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const current = pathname === '/student/search' ? (params.get('q') ?? '') : ''
  useEffect(() => setQuery(''), [pathname, current])

  return (
    <TopHeader>
      <form
        className="search-form"
        onSubmit={(e) => {
          e.preventDefault()
          navigate(`/student/search?q=${encodeURIComponent(query.trim())}`)
        }}
      >
        <Icon name="search" className="search-icon" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari materi, PDF, atau quiz…"
          name="q"
          className="search-input"
        />
      </form>
      <div className="header-actions">
        <Link
          to="/student/notifications"
          aria-label={`Notifikasi, ${unread} belum dibaca`}
          className="bell-link"
        >
          <ColorIcon name="bell" tile={false} size={28} />
          {unread > 0 && <span className="bell-dot" />}
        </Link>
        <UserMenu
          name={user.name}
          sub={[user.grade && `Kelas ${user.grade}`, user.package].filter(Boolean).join(' · ')}
          avatar={user.avatar}
          photo={user.photo}
          links={[
            { to: '/student/profile', label: 'Profil' },
            { to: '/student/plans', label: 'Paket & Coin' }
          ]}
        />
      </div>
    </TopHeader>
  )
}

export default function StudentLayout() {
  return (
    <StudentProfileProvider>
      <StudentFrame />
    </StudentProfileProvider>
  )
}

function StudentFrame() {
  const { pathname } = useLocation()
  const unread = useDb('sNotifications').filter((n) => n.unread).length
  const pending = Object.values(useDb('sAttempts')).sort((a, b) => b.id - a.id)[0]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Wrapper>
      <Sidebar>
        <div className="side-logo">
          <Logo to="/student" width={156} />
        </div>
        <div className="side-scroll">
          <nav className="side-nav" aria-label="Menu siswa">
            {MAIN.map((item) => (
              <NavItem key={item[0]} item={item} active={isActive(pathname, item[0])} />
            ))}
            <div className="side-divider" />
            {ACCOUNT.map((item) => (
              <NavItem
                key={item[0]}
                item={item}
                active={isActive(pathname, item[0])}
                badge={item[2] === 'bell' ? unread : 0}
              />
            ))}
          </nav>
        </div>
        <div className="promo">
          <p className="promo-title">Belajar 15 menit hari ini</p>
          <p className="promo-sub">Yuk lanjut belajar hari ini!</p>
          <Button size="sm" to="/student/modules?lanjut=1" className="promo-button">
            Mulai
          </Button>
          <Rumbi pose="baca" className="promo-rumbi" />
        </div>
      </Sidebar>

      <Header unread={unread} />

      <div className="content">
        {pending && (
          <Link to={`/student/quiz/${pending.id}`} className="pending">
            <Icon name="timer" className="pending-icon" />
            <span className="pending-title">Quiz “{pending.title}” belum dikumpulkan.</span>
            <span className="pending-action">Lanjutkan</span>
          </Link>
        )}
        <ErrorBoundary resetKey={pathname}>
          <Outlet />
        </ErrorBoundary>
      </div>

      <BottomNav aria-label="Navigasi bawah">
        <div className="bottom-grid">
          {TABS.map(([href, label, icon]) => {
            const on =
              href === '/student/daily-quiz'
                ? QUIZ_PATHS.some((p) => pathname.startsWith(p))
                : isActive(pathname, href)
            return (
              <Link
                key={href}
                to={href}
                aria-current={on ? 'page' : undefined}
                className={cx('tab', on ? 'is-on' : 'is-off')}
              >
                {on && <span className="tab-marker" />}
                <span className={cx('tab-icon', on ? 'is-on' : 'is-off')}>
                  <ColorIcon name={icon} tile={false} size={24} />
                </span>
                {label}
              </Link>
            )
          })}
        </div>
      </BottomNav>
    </Wrapper>
  )
}
