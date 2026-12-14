import { useEffect, useState } from 'react'
import styled from 'styled-components'

import { WhatsAppIcon } from '@/components/icons'
import { anim } from '@/components/ui'
import { UI, WA_URL } from '@/content/common'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Tip = styled.span`
  pointer-events: none;
  position: absolute;
  right: 100%;
  margin-right: 12px;
  display: none;
  translate: 4px 0;
  white-space: nowrap;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.navy};
  padding: 6px 12px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
  opacity: 0;
  box-shadow: ${({ theme }) => theme.shadows.float};
  ${transition}

  ${up.lg} {
    display: block;
  }
`

const Btn = styled.a`
  position: fixed;
  bottom: max(1.25rem, env(safe-area-inset-bottom));
  right: 20px;
  z-index: 40;
  display: grid;
  height: 56px;
  width: 56px;
  place-items: center;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.whatsapp};
  color: #fff;
  box-shadow: 0 12px 28px rgb(19 166 90 / 0.4);
  ${transition}
  transition-duration: 0.3s;
  ${({ $show }) => !$show && 'pointer-events: none; translate: 0 24px; scale: 0.75; opacity: 0;'}

  svg {
    height: 28px;
    width: 28px;
  }

  ${hover} {
    &:hover {
      ${({ $show }) => $show && 'translate: 0 -2px;'}
      background-color: ${({ theme }) => theme.colors.whatsappHover};
    }
    &:hover ${Tip} {
      translate: 0 0;
      opacity: 1;
    }
  }

  ${up.lg} {
    bottom: 32px;
    right: 32px;
    height: 64px;
    width: 64px;

    svg {
      height: 32px;
      width: 32px;
    }
  }
`

const Ring = styled.span`
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 2px solid ${({ theme }) => theme.colors.whatsapp};
  ${anim.pulseRing}
`

/** Tombol WhatsApp melayang. afterHero: muncul setelah scroll > 60% tinggi layar (beranda). */
export default function WhatsAppFloat({ afterHero = false }) {
  const { l } = useLocalized()
  const [show, setShow] = useState(!afterHero)

  useEffect(() => {
    if (!afterHero) {
      setShow(true)
      return undefined
    }
    const check = () => setShow(window.scrollY > window.innerHeight * 0.6)
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [afterHero])

  return (
    <Btn
      href={WA_URL}
      $show={show}
      aria-hidden={!show || undefined}
      tabIndex={show ? undefined : -1}
      target="_blank"
      rel="noreferrer"
      aria-label={l(UI.chatAdminWa)}
    >
      <Ring aria-hidden className="motion-safe-anim" />
      <WhatsAppIcon />
      <Tip aria-hidden>{l(UI.chatAdmin)}</Tip>
    </Btn>
  )
}
