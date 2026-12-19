// Design system "aplikasi" (quiz trial, login, dashboard) — dari komponen asli rumbasha.vercel.app.
import { forwardRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { hover } from '@/styles/theme'

/* ---------- Ikon lucide (stroke 2, round) ---------- */

const Lucide = ({ children, size = 16, ...p }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...p}
  >
    {children}
  </svg>
)
export const IconArrowLeft = (p) => (
  <Lucide {...p}>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </Lucide>
)
export const IconArrowRight = (p) => (
  <Lucide {...p}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Lucide>
)
export const IconChevronRight = (p) => (
  <Lucide {...p}>
    <path d="m9 18 6-6-6-6" />
  </Lucide>
)
export const IconTimer = (p) => (
  <Lucide {...p}>
    <line x1="10" x2="14" y1="2" y2="2" />
    <line x1="12" x2="15" y1="14" y2="11" />
    <circle cx="12" cy="14" r="8" />
  </Lucide>
)
export const IconLock = (p) => (
  <Lucide {...p}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </Lucide>
)
export const IconEye = (p) => (
  <Lucide {...p}>
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  </Lucide>
)
export const IconEyeOff = (p) => (
  <Lucide {...p}>
    <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
    <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
    <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
    <path d="m2 2 20 20" />
  </Lucide>
)
export const IconInfo = (p) => (
  <Lucide {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </Lucide>
)

/* ---------- Gambar ---------- */

export function Rumbi({ pose, alt = '', className, style }) {
  return (
    <img
      src={`/illustrations/rumbi/${pose}.svg`}
      alt={alt}
      className={className}
      style={{ userSelect: 'none', ...style }}
      draggable={false}
    />
  )
}

export function AppLogo({ width = 110, to = '/' }) {
  return (
    <Link
      to={to}
      aria-label="Rumbasha Learning Center"
      style={{ display: 'inline-block', flexShrink: 0 }}
    >
      <img
        src="/images/logo-rumbasha.webp"
        alt="Rumbasha Learning Center"
        width={560}
        height={174}
        style={{ height: 'auto', width }}
      />
    </Link>
  )
}

/* ---------- Tombol ---------- */

const VARIANTS = {
  default: css`
    background-image: linear-gradient(to bottom, #5558c9, #3f4197);
    color: #fff;
    box-shadow: 0 6px 14px 0 #3f419759;
    ${hover} {
      &:hover {
        filter: brightness(1.1);
      }
    }
  `,
  secondary: css`
    background-color: #eef0ff;
    color: #3f4197;
    ${hover} {
      &:hover {
        background-color: #e3e6ff;
      }
    }
  `,
  outline: css`
    border: 1px solid #e3e5f0;
    background-color: #fff;
    color: #0e1168;
    ${hover} {
      &:hover {
        background-color: #f4f5fa;
      }
    }
  `,
  ghost: css`
    color: #0e1168;
    ${hover} {
      &:hover {
        background-color: #f4f5fa;
      }
    }
  `,
  accent: css`
    background-image: linear-gradient(to bottom, #ff9a4d, #f47a22);
    color: #fff;
    box-shadow: 0 6px 14px 0 #f7843366;
    ${hover} {
      &:hover {
        filter: brightness(1.05);
      }
    }
  `
}

const SIZES = {
  sm: css`
    height: 32px;
    border-radius: 16px;
    padding-inline: 14px;
    font-size: 13px;
  `,
  md: css`
    height: 40px;
    border-radius: 20px;
    padding-inline: 18px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
  `,
  lg: css`
    height: 48px;
    border-radius: 24px;
    padding-inline: 24px;
    font-size: 15px;
  `
}

const buttonCss = css`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  font-weight: 600;
  transition-property:
    color, background-color, border-color, opacity, box-shadow, transform, translate, filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 0.15s;
  ${({ $variant = 'default' }) => VARIANTS[$variant]}
  ${({ $size = 'md' }) => SIZES[$size]}
  ${({ $block }) => $block && 'width: 100%;'}

  &:disabled {
    pointer-events: none;
    opacity: 0.5;
  }
  &:focus-visible {
    outline: 2px solid #3f4197;
    outline-offset: 2px;
  }
  svg {
    height: 16px;
    width: 16px;
  }
`

const StyledButton = styled.button`
  ${buttonCss}
`
const StyledLinkButton = styled(Link)`
  ${buttonCss}
`

export const Button = forwardRef(function Button(
  { variant, size, block, type = 'button', ...rest },
  ref
) {
  return (
    <StyledButton ref={ref} type={type} $variant={variant} $size={size} $block={block} {...rest} />
  )
})

export function LinkButton({ variant, size, block, ...rest }) {
  return <StyledLinkButton $variant={variant} $size={size} $block={block} {...rest} />
}

/* ---------- Form ---------- */

const controlCss = css`
  width: 100%;
  border-radius: 12px;
  border: 1px solid #e3e5f0;
  background-color: #fff;
  padding-inline: 14px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  color: #0e1168;
  outline: none;
  transition-property: color, background-color, border-color, box-shadow;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 0.15s;

  &::placeholder {
    color: #9a9cb8;
  }
  &:focus {
    border-color: #3f4197;
    box-shadow: 0 0 0 3px rgb(63 65 151 / 0.14);
  }
  &[aria-invalid='true'] {
    border-color: #dc2626;
    box-shadow: 0 0 0 3px rgb(220 38 38 / 0.12);
  }
  &:disabled {
    background-color: #f4f5fa;
    color: #6b6e94;
  }
`

export const Input = styled.input`
  ${controlCss}
  height: 44px;
`

const PasswordWrap = styled.div`
  position: relative;

  input {
    width: 100%;
    padding-inline-end: 44px;
  }
  .toggle {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    display: grid;
    width: 44px;
    place-items: center;
    border-radius: 12px;
    color: #6b6e94;
    cursor: pointer;
  }
  .toggle:hover {
    color: #0e1168;
  }
  .toggle:focus-visible {
    outline: 2px solid #3f4197;
    outline-offset: -2px;
  }
`

/** Input kata sandi dengan tombol tampilkan/sembunyikan. Props lain diteruskan ke <input>. */
export const PasswordInput = forwardRef(function PasswordInput(
  { showLabel = 'Tampilkan kata sandi', hideLabel = 'Sembunyikan kata sandi', ...props },
  ref
) {
  const [visible, setVisible] = useState(false)
  const Eye = visible ? IconEyeOff : IconEye
  return (
    <PasswordWrap>
      <Input {...props} ref={ref} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="toggle"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
      >
        <Eye size={18} />
      </button>
    </PasswordWrap>
  )
})

const FieldWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  & > label {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: #0e1168;
  }
  & > p.err {
    font-size: 13px;
    font-weight: 600;
    color: #dc2626;
  }
  & > p.hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: #6b6e94;
  }
`

export function Field({ label, hint, error, htmlFor, children, className }) {
  return (
    <FieldWrap className={className}>
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
      {error ? <p className="err">{error}</p> : hint ? <p className="hint">{hint}</p> : null}
    </FieldWrap>
  )
}

const CheckLabel = styled.label`
  display: inline-flex;
  cursor: pointer;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  color: #0e1168;
`

const CheckInput = styled.input`
  height: 18px;
  width: 18px;
  flex-shrink: 0;
  cursor: pointer;
  appearance: none;
  border-radius: 5px;
  border: 1px solid #c9cbe0;
  background-color: #fff;
  background-position: center;
  background-repeat: no-repeat;
  transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);

  &:checked {
    border-color: #3f4197;
    background-color: #3f4197;
    background-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='white'%20stroke-width='3.5'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M20%206%209%2017l-5-5'/%3E%3C/svg%3E");
    background-size: 12px;
  }
  &:focus-visible {
    outline: 2px solid #3f4197;
    outline-offset: 2px;
  }
`

export function Checkbox({ label, ...rest }) {
  const box = <CheckInput type="checkbox" {...rest} />
  return label ? (
    <CheckLabel>
      {box}
      {label}
    </CheckLabel>
  ) : (
    box
  )
}

/* ---------- Badge & Card ---------- */

const BADGE = {
  default: 'background-color:#3f4197;color:#fff;',
  secondary: 'background-color:#f4f5fa;color:#4a4d72;',
  outline: 'border:1px solid #e3e5f0;background-color:#fff;color:#0e1168;',
  success: 'background-color:#e6f6ec;color:#15803d;',
  info: 'background-color:#eef0ff;color:#3f4197;',
  accent: 'background-color:#fff0e3;color:#c25a12;'
}

export const Badge = styled.span`
  display: inline-flex;
  height: 24px;
  flex-shrink: 0;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  border-radius: 12px;
  padding-inline: 10px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
  ${({ $variant = 'secondary' }) => BADGE[$variant]}

  svg {
    height: 12px;
    width: 12px;
  }
`

export const Card = styled.div`
  border-radius: 20px;
  border: 1px solid #eceef5;
  background-color: #fff;
  box-shadow: 0 8px 24px 0 #0e11680f;
`
