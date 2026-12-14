import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { ChevronDown } from '@/components/icons'
import { Motion, Presence, useScrollY } from '@/components/motion'
import { NAV_ITEMS, PROGRAM_MENU, UI } from '@/content/common'
import useLocalized from '@/hooks/useLocalized'
import { transition, transitionAll, transitionColors, transitionTransform } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const EASE = [0.22, 1, 0.36, 1]

const Sticky = styled.div`
  position: sticky;
  top: 16px;
  z-index: 50;
  margin-bottom: -92px;
  margin-top: 16px;
  padding-inline: 16px;

  ${up.lg} {
    padding-inline: 40px;
  }
`

const HeaderBar = styled(Motion)`
  margin-inline: auto;
  display: flex;
  height: 76px;
  max-width: 1360px;
  align-items: center;
  justify-content: space-between;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  padding-inline: 16px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background-color: ${({ $scrolled }) => ($scrolled ? 'rgb(255 255 255 / 0.95)' : 'rgb(255 255 255 / 0.8)')};
  box-shadow: ${({ $scrolled }) => ($scrolled ? '0 14px 36px rgb(14 17 104 / 0.12)' : '0 10px 30px rgb(14 17 104 / 0.08)')};

  ${up.lg} {
    padding-inline: 18px;
  }
`

const LogoLink = styled(Link)`
  flex-shrink: 0;

  img {
    margin-left: 18px;
    height: auto;
    width: 130px;

    ${up.lg} {
      width: 155px;
    }
  }
`

const Nav = styled.nav`
  display: none;
  align-items: center;
  gap: 24px;

  ${up.lg} {
    display: flex;
  }
  ${up.xl} {
    gap: 32px;
  }
`

const NavLabel = styled.span`
  ${transitionColors}
`

const NavChevron = styled(ChevronDown)`
  height: 16px;
  width: 16px;
  ${transitionTransform}
`

const Dot = styled.span`
  position: absolute;
  bottom: -6px;
  left: ${({ $menu }) => ($menu ? '24px' : '50%')};
  height: 6px;
  width: 6px;
  translate: -50% 0;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.orange};
  ${transitionAll}
  transition-duration: 0.3s;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  scale: ${({ $active }) => ($active ? 1 : 0)};
`

const Dropdown = styled.div`
  visibility: hidden;
  position: absolute;
  left: 50%;
  top: 100%;
  z-index: 10;
  width: 208px;
  translate: -50% 8px;
  padding-top: 16px;
  opacity: 0;
  ${transitionAll}
  transition-duration: 0.2s;
`

const NavItem = styled.div`
  position: relative;

  &:focus-within ${Dropdown} {
    visibility: visible;
    translate: -50% 0;
    opacity: 1;
  }

  ${hover} {
    &:hover ${NavLabel} {
      color: ${({ theme }) => theme.colors.orange};
    }
    &:hover ${NavChevron} {
      rotate: 180deg;
    }
    &:hover ${Dot} {
      scale: 1;
      opacity: 1;
    }
    &:hover ${Dropdown} {
      visibility: visible;
      translate: -50% 0;
      opacity: 1;
    }
  }
`

const NavLink = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding-block: 8px;
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.navy};
`

const DropList = styled.ul`
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  padding: 8px;
  box-shadow: ${({ theme }) => theme.shadows.float};
`

const DropLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 12px;
  padding: 10px 14px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.navy};
  ${transition}

  span {
    font-size: 11px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.muted2};
  }

  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.lavender};
      color: ${({ theme }) => theme.colors.orange};
    }
  }
`

const Actions = styled.div`
  display: none;
  align-items: center;
  gap: 18px;

  ${up.lg} {
    display: flex;
  }
`

const btnBase = css`
  display: inline-flex;
  height: 46px;
  align-items: center;
  border-radius: 12px;
  padding-inline: 20px;
  font-size: 13px;
  font-weight: 600;
  ${transition}
`

const LoginBtn = styled(Link)`
  ${btnBase}
  border: 1.5px solid ${({ theme }) => theme.colors.lineStrong};
  color: ${({ theme }) => theme.colors.indigo};

  ${hover} {
    &:hover {
      border-color: ${({ theme }) => theme.colors.indigo};
      background-color: ${({ theme }) => theme.colors.lavender};
    }
  }
`

const ContactBtn = styled(Link)`
  ${btnBase}
  background-color: ${({ theme }) => theme.colors.orange};
  color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.cta};

  ${hover} {
    &:hover {
      translate: 0 -2px;
      background-color: ${({ theme }) => theme.colors.orangeHover};
    }
  }
`

const Burger = styled.button`
  display: grid;
  height: 44px;
  width: 44px;
  place-items: center;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.line};

  ${up.lg} {
    display: none;
  }
`

const BurgerBox = styled.span`
  position: relative;
  display: block;
  height: 12px;
  width: 20px;
`

const BurgerLine = styled.span`
  position: absolute;
  left: 0;
  height: 2px;
  width: 20px;
  border-radius: 4px;
  background-color: ${({ theme }) => theme.colors.navy};
  ${transition}
  ${({ $pos, $open }) =>
    $pos === 'top'
      ? css`
          top: 0;
          ${$open && 'translate: 0 5px; rotate: 45deg;'}
        `
      : css`
          bottom: 0;
          ${$open && 'translate: 0 -5px; rotate: -45deg;'}
        `}
`

const MobileNav = styled(Motion)`
  margin-inline: auto;
  margin-top: 8px;
  max-width: 1360px;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background-color: #fff;
  padding: 16px;
  box-shadow: ${({ theme }) => theme.shadows.float};

  ${up.lg} {
    display: none;
  }
`

const MobileLink = styled(Link)`
  display: block;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.navy};

  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.lavender};
    }
  }
`

const MobileSub = styled.div`
  margin-bottom: 4px;
  margin-left: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  border-left: 1px solid ${({ theme }) => theme.colors.line};
  padding-left: 12px;

  a {
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.muted};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.lavender};
      }
    }
  }
`

const MobileActions = styled.div`
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  a {
    display: grid;
    height: 44px;
    place-items: center;
    border-radius: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
  }
  a:first-child {
    border: 1.5px solid ${({ theme }) => theme.colors.lineStrong};
    color: ${({ theme }) => theme.colors.indigo};
  }
  a:last-child {
    background-color: ${({ theme }) => theme.colors.orange};
    color: #fff;
  }
`

function activeKey(pathname) {
  if (pathname === '/') return 'program'
  if (pathname.startsWith('/pricing')) return 'pricing'
  if (pathname.startsWith('/alumni')) return 'alumni'
  return null
}

export default function Navbar() {
  const { l } = useLocalized()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = activeKey(pathname)

  useScrollY((y) => setScrolled(y > 40))

  return (
    <Sticky>
      <HeaderBar
        tag="header"
        $scrolled={scrolled}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          transition:
            'background-color 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)'
        }}
      >
        <LogoLink to="/" aria-label="Rumbasha Learning Center">
          <img
            src="/images/logo-rumbasha.webp"
            alt="Rumbasha Learning Center"
            width={560}
            height={174}
          />
        </LogoLink>

        <Nav aria-label={l(UI.mainNav)}>
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.key}>
              <NavLink to={item.href}>
                <NavLabel>{l(item.label)}</NavLabel>
                {item.hasMenu && <NavChevron />}
                <Dot $active={item.key === active} $menu={item.hasMenu} />
              </NavLink>
              {item.hasMenu && (
                <Dropdown>
                  <DropList>
                    {PROGRAM_MENU.map((m) => (
                      <li key={m.key}>
                        <DropLink to={`/program/${m.key}`}>
                          {l(m.label)}
                          <span>{l(UI.soon)}</span>
                        </DropLink>
                      </li>
                    ))}
                  </DropList>
                </Dropdown>
              )}
            </NavItem>
          ))}
        </Nav>

        <Actions>
          <LoginBtn to="/login">{l(UI.login)}</LoginBtn>
          <ContactBtn to="/#kontak">{l(UI.contactUs)}</ContactBtn>
        </Actions>

        <Burger
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={l(UI.openMenu)}
        >
          <BurgerBox>
            <BurgerLine $pos="top" $open={open} />
            <BurgerLine $pos="bottom" $open={open} />
          </BurgerBox>
        </Burger>
      </HeaderBar>

      <Presence>
        {open && (
          <MobileNav
            key="mobile-nav"
            tag="nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {NAV_ITEMS.map((item) => (
              <div key={item.key}>
                <MobileLink to={item.href} onClick={() => setOpen(false)}>
                  {l(item.label)}
                </MobileLink>
                {item.hasMenu && (
                  <MobileSub>
                    {PROGRAM_MENU.map((m) => (
                      <Link key={m.key} to={`/program/${m.key}`} onClick={() => setOpen(false)}>
                        {l(m.label)}
                      </Link>
                    ))}
                  </MobileSub>
                )}
              </div>
            ))}
            <MobileActions>
              <Link to="/login" onClick={() => setOpen(false)}>
                {l(UI.login)}
              </Link>
              <Link to="/#kontak" onClick={() => setOpen(false)}>
                {l(UI.contactUs)}
              </Link>
            </MobileActions>
          </MobileNav>
        )}
      </Presence>
    </Sticky>
  )
}
