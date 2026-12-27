import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import PasswordDialog from '@/components/common/PasswordDialog'
import { useAuth } from '@/context/AuthContext'
import { THEME_OPTIONS, useThemeMode } from '@/context/ThemeModeContext'
import { errorText } from '@/shared/admin/apiHelpers'
import DataSegment from '@/shared/admin/components/DataSegment'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { ADMIN_URL, dayLabel, daysUntil, num } from '@/shared/student/data'
import { useStudentProfile } from '@/shared/student/profile'
import { Bar, MyStats, StudentPage } from '@/shared/student/ui'
import { Avatar, Badge, Button, Icon } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import MenuText from './components/MenuText'

const Wrapper = styled.div`
  .profile-title {
    display: none;
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
    ${up.lg} {
      display: block;
    }
  }
  .identity {
    gap: 16px;
    margin-top: 8px;
    display: flex;
    align-items: center;
    ${up.lg} {
      margin-top: 20px;
    }
  }
  .identity-avatar {
    position: relative;
    flex-shrink: 0;
  }
  .avatar {
    width: 72px;
    height: 72px;
    box-shadow: 0 0 0 6px ${({ theme }) => theme.colors.accentSoft};
  }
  .avatar-badge {
    border-radius: 9999px;
    width: 28px;
    height: 28px;
    bottom: calc(4px * -1);
    right: calc(4px * -1);
    display: grid;
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.card};
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primaryFill};
    place-items: center;
    color: #ffffff;
  }
  .badge-icon {
    width: 14px;
    height: 14px;
  }
  .identity-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .identity-name {
    font-size: 22px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.25;
  }
  .identity-meta {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .identity-tags {
    gap: 6px;
    margin-top: 6px;
    display: flex;
    flex-wrap: wrap;
  }
  .identity-edit {
    gap: 6px;
    display: none;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
    ${up.sm} {
      display: flex;
    }
  }
  .edit-icon {
    width: 16px;
    height: 16px;
  }
  .plan {
    padding: 20px;
    margin-top: 24px;
  }
  .plan-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .plan-name {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .plan-label {
    margin-top: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .plan-coin {
    font-size: 22px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .plan-side {
    text-align: right;
  }
  .plan-topup {
    gap: 4px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .topup-icon {
    width: 16px;
    height: 16px;
  }
  .plan-until {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .plan-bar {
    margin-top: 16px;
  }
  .appearance {
    margin-top: 24px;
    ${up.lg} {
      display: none;
    }
  }
  .appearance-title {
    margin-bottom: 8px;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .menu {
    margin-top: 24px;
  }
  .menu-row {
    gap: 16px;
    padding-block: 16px;
    display: flex;
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    align-items: center;
    &:last-child {
      border-width: 0px;
    }
  }
  .logout {
    gap: 16px;
    padding-block: 16px;
    width: 100%;
    display: flex;
    font-size: 15px;
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.destructive};
  }
  .logout-icon {
    width: 20px;
    height: 20px;
  }
  .version {
    margin-top: 24px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }

  .menu-row.is-full {
    width: 100%;
  }
  .state {
    margin-top: 24px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .retry {
    margin-top: 8px;
  }
`

const Settings = styled(Link)`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.ink};
  .settings-icon {
    width: 20px;
    height: 20px;
  }
`

export default function Profile() {
  const { user, loading, error, reload } = useStudentProfile()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState(false)
  const { mode, setMode } = useThemeMode()
  return (
    <StudentPage
      title="Profil"
      back={null}
      right={
        <Settings to="/student/profile/details" aria-label="Pengaturan">
          <Icon name="settings" className="settings-icon" />
        </Settings>
      }
      aside={<MyStats />}
    >
      <Wrapper className="page-content">
        <h1 className="profile-title">Profil</h1>
        {!user.ready && (
          <div className="state">
            {error && !loading ? (
              <>
                <ErrorNote>Gagal memuat profil: {errorText(error)}</ErrorNote>
                <Button size="sm" onClick={() => reload()} className="retry">
                  Coba lagi
                </Button>
              </>
            ) : (
              <PageLoader label="Memuat profil…" />
            )}
          </div>
        )}
        <div className="appearance">
          <p className="appearance-title">Tampilan</p>
          <DataSegment items={THEME_OPTIONS} value={mode} onChange={setMode} flush />
        </div>
        {user.ready && (
          <>
            <div className="identity">
              <Link
                to="/student/profile/details"
                aria-label="Ganti foto profil"
                className="identity-avatar"
              >
                <Avatar n={user.avatar} src={user.photo} className="avatar" />
                <span className="avatar-badge">
                  <Icon name="pencil" className="badge-icon" />
                </span>
              </Link>
              <div className="identity-body">
                <p className="identity-name">{user.name}</p>
                <p className="identity-meta">
                  {[user.grade && `Kelas ${user.grade}`, user.school].filter(Boolean).join(' · ') ||
                    user.username}
                </p>
                <div className="identity-tags">
                  {user.package && <Badge variant="outline">{user.package}</Badge>}
                  {user.target && <Badge>Target {user.target}</Badge>}
                </div>
              </div>
              <Link to="/student/profile/details" className="identity-edit">
                <Icon name="pencil" className="edit-icon" />
                Edit
              </Link>
            </div>
            <Card className="plan">
              <div className="plan-row">
                <div>
                  <p className="plan-name">
                    {user.package ? `Paket ${user.package}` : 'Belum ada paket'}
                  </p>
                  <p className="plan-label">Coin</p>
                  <p className="plan-coin">{num(user.coin)}</p>
                </div>
                <div className="plan-side">
                  <Link to="/student/plans?tab=coin" className="plan-topup">
                    <Icon name="plus" className="topup-icon" />
                    Isi coin
                  </Link>
                  {user.planUntil && (
                    <>
                      <p className="plan-label">Aktif sampai</p>
                      <p className="plan-until">{dayLabel(user.planUntil, true)}</p>
                    </>
                  )}
                </div>
              </div>
              {user.planUntil && (
                <Bar
                  value={Math.min(100, ((user.daysLeft ?? daysUntil(user.planUntil)) / 180) * 100)}
                  className="plan-bar"
                />
              )}
            </Card>
            <div className="menu">
              <Link to="/student/plans" className="menu-row">
                <MenuText
                  icon="wallet"
                  title="Paket & Coin"
                  sub="Upgrade paket, isi coin, riwayat transaksi"
                />
              </Link>
              <Link to="/student/profile/details" className="menu-row">
                <MenuText icon="user" title="Data diri" sub="Nama, email, nomor HP, foto" />
              </Link>
              <Link to="/student/profile/details#ortu" className="menu-row">
                <MenuText
                  icon="users"
                  title="Kontak orang tua / wali"
                  sub={user.parentPhoneMasked || 'Belum diisi'}
                />
              </Link>
              <Link to="/student/profile/history" className="menu-row">
                <MenuText icon="history" title="Riwayat belajar" sub="Export PDF untuk orang tua" />
              </Link>
              <button type="button" onClick={() => setPassword(true)} className="menu-row is-full">
                <MenuText icon="lock" title="Kata sandi" sub="Ubah kata sandi akun" />
              </button>
              <a href={ADMIN_URL} target="_blank" rel="noreferrer" className="menu-row">
                <MenuText icon="circle-question-mark" title="Bantuan & masukan" />
              </a>
              <button
                type="button"
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                className="logout"
              >
                <Icon name="log-out" className="logout-icon" />
                Keluar
              </button>
            </div>
          </>
        )}
        <PasswordDialog open={password} onClose={() => setPassword(false)} />
      </Wrapper>
    </StudentPage>
  )
}
