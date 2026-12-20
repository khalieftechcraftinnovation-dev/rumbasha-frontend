import '@/shared/admin/data'

import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import ErrorBoundary from '@/components/common/ErrorBoundary'
import PageLoader from '@/components/common/PageLoader'
import { useAuth } from '@/context/AuthContext'
import UserMenu from '@/layouts/UserMenu'
import { useDb } from '@/shared/store'
import { cx, Icon, Logo } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  background-color: #ffffff;
  min-height: 100dvh;
  ${up.lg} {
    padding-left: 248px;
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
  .side-brand {
    padding-inline: 12px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .side-badge {
    border-radius: 8px;
    padding-inline: 8px;
    padding-block: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.accentSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .side-scroll {
    min-height: 0;
    flex: 1 1 0%;
    overflow-y: auto;
  }
  .side-nav {
    display: flex;
    flex-direction: column;
  }
  .nav-group {
    margin-bottom: 8px;
  }
  .nav-title {
    padding-inline: 14px;
    padding-bottom: 6px;
    padding-top: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .nav-item {
    border-radius: 16px;
    gap: 12px;
    padding-inline: 14px;
    height: 40px;
    display: flex;
    font-size: 15px;
    align-items: center;
    ${transition};
  }
  .nav-item.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
  .nav-item.is-off {
    color: ${({ theme }) => theme.colors.ink2};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
        color: ${({ theme }) => theme.colors.ink};
      }
    }
  }
  .nav-icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
  .nav-label {
    flex: 1 1 0%;
  }
  .nav-badge {
    border-radius: 8px;
    padding-inline: 6px;
    padding-block: 2px;
    font-size: 11px;
    background-color: ${({ theme }) => theme.colors.accentSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accentInk};
  }
`

const Topbar = styled.header`
  top: 0;
  border-bottom-width: 1px;
  border-color: ${({ theme }) => theme.colors.appBorder};
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  background-color: color-mix(in oklab, #ffffff 90%, transparent);
  position: sticky;
  z-index: 20;
  .top-row {
    gap: 16px;
    padding-inline: 16px;
    height: 76px;
    display: flex;
    align-items: center;
    ${up.sm} {
      padding-inline: 32px;
    }
  }
  .top-logo {
    ${up.lg} {
      display: none;
    }
  }
  .top-heading-wrap {
    display: none;
    ${up.lg} {
      display: block;
    }
  }
  .top-heading {
    min-width: 0;
  }
  .top-title {
    font-size: 19px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.25;
  }
  .top-group {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .top-search {
    margin-left: auto;
    max-width: 380px;
    width: 100%;
    /* Disembunyikan sementara; tampilkan lagi dengan display: block di up.md */
    display: none;
    position: relative;
    ${up.lg} {
      margin-left: 40px;
    }
  }
  .top-search-icon {
    width: 18px;
    height: 18px;
    left: 16px;
    top: 50%;
    position: absolute;
    color: ${({ theme }) => theme.colors.subtle};
    translate: 0 calc(50% * -1);
  }
  .top-search-input {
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
  .top-actions {
    gap: 16px;
    margin-left: auto;
    display: flex;
    align-items: center;
  }
  .top-bell {
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    position: relative;
    color: ${({ theme }) => theme.colors.accent};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .top-bell-icon {
    width: 20px;
    height: 20px;
  }
  .top-bell-dot {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
    right: 10px;
    top: 8px;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 2px #ffffff;
  }
  .mobile-nav {
    gap: 6px;
    padding-inline: 16px;
    padding-bottom: 12px;
    display: flex;
    overflow-x: auto;
    ${up.lg} {
      display: none;
    }
  }
  .mobile-nav-item {
    border-radius: 16px;
    padding-inline: 12px;
    padding-block: 6px;
    font-size: 13px;
    font-weight: 600;
    flex-shrink: 0;
  }
  .mobile-nav-item.is-on {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
  }
  .mobile-nav-item.is-off {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
`

export const NAV = [
  { items: [{ to: '/admin', label: 'Beranda', icon: 'house' }] },
  {
    title: 'Konten',
    items: [
      { to: '/admin/materials', label: 'Materi', icon: 'file-text' },
      { to: '/admin/questions', label: 'Bank Soal', icon: 'library-big' },
      { to: '/admin/images', label: 'Image', icon: 'image' },
      { to: '/admin/master-data', label: 'Master Data', icon: 'database' }
    ]
  },
  {
    title: 'Quiz & Nilai',
    items: [
      { to: '/admin/quizzes', label: 'Quiz', icon: 'clipboard-check' },
      { to: '/admin/access-codes', label: 'Kode Akses', icon: 'key-round' },
      { to: '/admin/rumath', label: 'RUMATH', icon: 'calculator' },
      { to: '/admin/leaderboard', label: 'Leaderboard', icon: 'trophy' },
      { to: '/admin/report-quiz', label: 'Report Quiz', icon: 'chart-line' },
      { to: '/admin/report-rumath', label: 'Report RUMATH', icon: 'chart-column' }
    ]
  },
  {
    title: 'Pengguna',
    items: [
      { to: '/admin/users', label: 'User', icon: 'users' },
      { to: '/admin/leads', label: 'Calon Murid', icon: 'user-plus' },
      { to: '/admin/coins', label: 'Coin & Akses', icon: 'coins' },
      { to: '/admin/plans', label: 'Paket', icon: 'package' }
    ]
  },
  {
    title: 'Sistem',
    items: [
      { to: '/admin/landing-page', label: 'Landing Page', icon: 'globe' },
      { to: '/admin/tasks', label: 'Task', icon: 'list-checks', badge: 'Super' }
    ]
  }
]

const isActive = (path, to) => (to === '/admin' ? path === to : path.startsWith(to))

function currentTitle(path) {
  for (const group of NAV)
    for (const item of group.items)
      if (item.to !== '/admin' && path.startsWith(item.to))
        return { title: item.label, group: group.title }
  return { title: 'Beranda', group: 'Rumbasha' }
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const tasks = useDb('tasks')
  const [search, setSearch] = useState('')
  const { title, group } = currentTitle(pathname)
  const open = tasks.some((t) => t.mine && !t.done)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Rumbasha — Bimbel SD dan SMP'
  }, [pathname])

  return (
    <Wrapper>
      <Sidebar>
        <div className="side-brand">
          <Logo to="/admin" width={100} />
          <span className="side-badge">Admin</span>
        </div>
        <div className="side-scroll">
          <nav className="side-nav" aria-label="Menu admin">
            {NAV.map((g, i) => (
              <div key={i} className="nav-group">
                {g.title && <p className="nav-title">{g.title}</p>}
                {g.items.map((item) => {
                  const on = isActive(pathname, item.to)
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={cx('nav-item', on ? 'is-on' : 'is-off')}
                    >
                      <Icon name={item.icon} className="nav-icon" sw={on ? 2.2 : 1.8} />
                      <span className="nav-label">{item.label}</span>
                      {item.badge && <span className="nav-badge">{item.badge}</span>}
                    </Link>
                  )
                })}
              </div>
            ))}
          </nav>
        </div>
      </Sidebar>

      <Topbar>
        <div className="top-row">
          <div className="top-logo">
            <Logo to="/admin" width={84} />
          </div>
          <div className="top-heading-wrap">
            <div className="top-heading">
              <p className="top-title">{title}</p>
              <p className="top-group">{group}</p>
            </div>
          </div>
          <form
            className="top-search"
            onSubmit={(e) => {
              e.preventDefault()
              navigate(`/admin/search?q=${encodeURIComponent(search)}`)
            }}
          >
            <Icon name="search" className="top-search-icon" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari user, soal, materi, atau quiz…"
              className="top-search-input"
            />
          </form>
          <div className="top-actions">
            <Link to="/admin/tasks" aria-label="Task" className="top-bell">
              <Icon name="bell" className="top-bell-icon" />
              {open && <span className="top-bell-dot" />}
            </Link>
            <UserMenu
              name={user?.name === 'Rina' ? 'Rina Sari' : user?.name}
              sub={user?.email}
              avatar={3}
              links={[
                { to: '/admin', label: 'Beranda admin' },
                { to: '/', label: 'Lihat situs' }
              ]}
            />
          </div>
        </div>
        <div className="mobile-nav">
          {NAV.flatMap((g) => g.items).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cx('mobile-nav-item', isActive(pathname, item.to) ? 'is-on' : 'is-off')}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </Topbar>

      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </Wrapper>
  )
}
