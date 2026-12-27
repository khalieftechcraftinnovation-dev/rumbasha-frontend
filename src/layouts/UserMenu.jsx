import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import PasswordDialog from '@/components/common/PasswordDialog'
import { useAuth } from '@/context/AuthContext'
import { Avatar, cx, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

const Wrapper = styled.div`
  position: relative;
  .menu-trigger {
    border-radius: 9999px;
    gap: 12px;
    padding-block: 4px;
    padding-left: 4px;
    padding-right: 8px;
    display: flex;
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .menu-avatar {
    width: 44px;
    height: 44px;
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.accentSoft};
  }
  .menu-who {
    max-width: 170px;
    text-align: left;
  }
  .menu-name {
    display: block;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-sub {
    display: block;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-caret {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
    ${transition};
  }
  .menu-caret.is-open {
    rotate: 180deg;
  }
  .menu-list {
    padding: 6px;
    border-radius: 16px;
    margin-top: 8px;
    width: 224px;
    right: 0;
    top: 100%;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    position: absolute;
    background-color: ${({ theme }) => theme.colors.card};
    z-index: 50;
    box-shadow: 0 24px 60px 0 #0e11682e;
  }
  .menu-link {
    width: 100%;
    text-align: left;
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    display: block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .menu-logout {
    border-radius: 12px;
    gap: 8px;
    padding-inline: 12px;
    padding-block: 8px;
    width: 100%;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    align-items: center;
    color: ${({ theme }) => theme.colors.destructive};
    text-align: left;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.destructiveSoft};
      }
    }
  }
  .menu-logout-icon {
    width: 16px;
    height: 16px;
  }
`

export default function UserMenu({ name, sub, avatar, photo, links, changePassword }) {
  const [open, setOpen] = useState(false)
  const [password, setPassword] = useState(false)
  const ref = useRef(null)
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  return (
    <Wrapper ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="menu-trigger"
      >
        <Avatar n={avatar} src={photo} className="menu-avatar" />
        <span className="menu-who">
          <span className="menu-name">{name}</span>
          <span className="menu-sub">{sub}</span>
        </span>
        <Icon name="chevron-down" className={cx('menu-caret', open && 'is-open')} />
      </button>
      {open && (
        <div className="menu-list">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="menu-link">
              {l.label}
            </Link>
          ))}
          {changePassword && (
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setPassword(true)
              }}
              className="menu-link"
            >
              Ubah kata sandi
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="menu-logout"
          >
            <Icon name="log-out" className="menu-logout-icon" />
            Keluar
          </button>
        </div>
      )}
      {changePassword && <PasswordDialog open={password} onClose={() => setPassword(false)} />}
    </Wrapper>
  )
}
