// Komponen bersama area aplikasi (admin & siswa) — tampilannya sama persis dengan situs asli.
// Semua komponen menerima className, jadi halaman bisa menimpa gayanya dari Wrapper masing-masing.
import {
  Checkbox as AntCheckbox,
  Dropdown,
  Input as AntInput,
  Select as AntSelect,
  Switch as AntSwitch
} from 'antd'
import { Children, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import styled, { css } from 'styled-components'

import {
  FForm,
  FieldGrid,
  FInput,
  FSelect,
  FSwitch,
  FTextArea,
  fullWidth,
  useForm,
  useFormSubmit
} from '@/components/form'
import ColorIconBase from '@/components/icons/ColorIcon'
import { useThemeMode } from '@/context/ThemeModeContext'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import Icon from './Icon'

export { Icon }
export const cx = (...c) => c.filter(Boolean).join(' ')

/* ---------- Gambar ---------- */

const AvatarImg = styled.img`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 9999px;
  object-fit: cover;
`

/** `src` = foto profil dari backend; tanpa foto dipakai gambar bawaan nomor `n`. */
export const Avatar = ({ n = 0, src, alt = '', ...rest }) => (
  <AvatarImg
    src={src || `/illustrations/avatar/av-${((n % 16) + 16) % 16}.svg`}
    alt={alt}
    draggable={false}
    {...rest}
  />
)

const RumbiImg = styled.img`
  user-select: none;
`

export const Rumbi = ({ pose, bust, ...rest }) => (
  <RumbiImg
    src={`/illustrations/rumbi/${pose}${bust ? '-bust' : ''}.webp`}
    alt=""
    draggable={false}
    {...rest}
  />
)

const LogoLink = styled(Link)`
  display: inline-block;
  flex-shrink: 0;

  img {
    width: ${({ $width }) => $width}px;
    height: auto;
  }
`

export function Logo({ to, width, className }) {
  const { isDark } = useThemeMode()
  return (
    <LogoLink to={to} aria-label="Rumbasha Learning Center" className={className} $width={width}>
      <img
        src={`/images/logo-rumbasha${isDark ? '-putih' : ''}.webp`}
        alt="Rumbasha Learning Center"
        width={560}
        height={174}
      />
    </LogoLink>
  )
}

/** Ikon berwarna; size dalam px. */
const ColorWrap = styled(ColorIconBase)`
  && {
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
  }
`
export const ColorIcon = ({ name, mapel, tile = true, size = 40, className }) => (
  <ColorWrap name={name} mapel={mapel} tile={tile} size="" $size={size} className={className} />
)

/* ---------- Tombol ---------- */

const VARIANT = {
  default: css`
    color: #fff;
    background-image: linear-gradient(
      to bottom in oklab,
      ${({ theme }) => theme.colors.primary2},
      ${({ theme }) => theme.colors.primaryFill}
    );
    box-shadow: 0 6px 14px 0 #3f419759;

    ${hover} {
      &:hover {
        filter: brightness(1.1);
      }
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.primarySoftHover};
      }
    }
  `,
  outline: css`
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    background-color: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.ink};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  `,
  ghost: css`
    color: ${({ theme }) => theme.colors.ink};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  `,
  accent: css`
    color: #fff;
    background-image: linear-gradient(to bottom in oklab, #ff9a4d, #f47a22);
    box-shadow: 0 6px 14px 0 #f7843366;

    ${hover} {
      &:hover {
        filter: brightness(1.05);
      }
    }
  `,
  destructive: css`
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    color: ${({ theme }) => theme.colors.destructiveInk};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.destructiveSoftHover};
      }
    }
  `,
  danger: css`
    background-color: ${({ theme }) => theme.colors.destructive};
    color: #fff;
  `
}

const SIZE = {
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
  `,
  icon: css`
    width: 40px;
    height: 40px;
    border-radius: 9999px;
  `,
  'icon-sm': css`
    width: 32px;
    height: 32px;
    border-radius: 9999px;
  `
}

const ButtonBase = styled.button`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  font-weight: 600;
  ${transition}

  &:focus-visible {
    outline-style: solid;
    outline-width: 2px;
    outline-offset: 2px;
    outline-color: ${({ theme }) => theme.colors.primary};
  }
  &:disabled {
    pointer-events: none;
    opacity: 0.5;
  }
  svg {
    width: 16px;
    height: 16px;
  }

  ${({ $variant }) => VARIANT[$variant]}
  ${({ $size }) => SIZE[$size]}
`

export function Button({ variant = 'default', size = 'md', to, href, type = 'button', ...rest }) {
  const look = { $variant: variant, $size: size }
  if (to) return <ButtonBase as={Link} to={to} {...look} {...rest} />
  if (href)
    return <ButtonBase as="a" href={href} target="_blank" rel="noreferrer" {...look} {...rest} />
  return <ButtonBase type={type} {...look} {...rest} />
}

/* ---------- Kartu & badge ---------- */

export const Card = styled.div`
  border-radius: 20px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border2};
  background-color: ${({ theme }) => theme.colors.card};
  box-shadow: 0 8px 24px 0 #0e11680f;
`

const BADGE = {
  default: ['primary', 'white'],
  secondary: ['surface', 'ink2'],
  success: ['successSoft', 'successInk'],
  danger: ['destructiveSoft', 'destructiveInk'],
  warning: ['warningSoft', 'warningInk'],
  info: ['primarySoft', 'primary'],
  accent: ['accentSoft', 'accentInk']
}

const BadgeBase = styled.span`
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

  svg {
    width: 12px;
    height: 12px;
  }

  ${({ $variant, theme }) =>
    $variant === 'outline'
      ? css`
          border-width: 1px;
          border-color: ${theme.colors.appBorder};
          background-color: ${({ theme }) => theme.colors.card};
          color: ${theme.colors.ink};
        `
      : css`
          background-color: ${theme.colors[BADGE[$variant][0]]};
          color: ${theme.colors[BADGE[$variant][1]]};
        `}
`
export const Badge = ({ variant = 'secondary', ...rest }) => (
  <BadgeBase $variant={variant} {...rest} />
)

/** Titik + label status, mis. Publish / Draft */
const DOT = {
  success: ['successInk', 'success'],
  muted: ['subtle', 'faint'],
  warning: ['warningInk', 'warning'],
  danger: ['destructiveInk', 'destructive']
}

const StatusText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
  color: ${({ $tone, theme }) => theme.colors[DOT[$tone][0]]};

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    background-color: ${({ $tone, theme }) => theme.colors[DOT[$tone][1]]};
  }
`
export const Status = ({ tone = 'success', children }) => (
  <StatusText $tone={tone}>
    <span className="status-dot" />
    {children}
  </StatusText>
)

const Track = styled.div`
  height: 8px;
  overflow: hidden;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.surface};

  .progress-fill {
    height: 100%;
    border-radius: 9999px;
    transition-property: width;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 500ms;
  }
`

export const Progress = ({ value, color = 'var(--c-primaryFill)', className }) => (
  <Track className={className}>
    <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
  </Track>
)

/* ---------- Form ---------- */

/*
 * Kontrol form memakai komponen antd (gaya bawaan antd). API-nya tetap sama dengan
 * versi native sebelumnya: onChange menerima event ({ target: { value, name, checked } }).
 * Untuk form baru, pakai komponen F* dari '@/components/form' agar tanpa useState.
 */
export const Input = (props) => <AntInput {...props} />
export const Textarea = (props) => <AntInput.TextArea autoSize={{ minRows: 3 }} {...props} />

const optionsOf = (options, children) => {
  const fromChildren = Children.toArray(children)
    .filter((c) => c?.props)
    .map((c) => ({ value: c.props.value ?? c.props.children, label: c.props.children }))
  return (children ? fromChildren : options).map((o) => {
    const v = typeof o === 'object' ? o : { value: o, label: o }
    return { value: String(v.value), label: v.label }
  })
}

/** options: ["A"] atau [{ value, label }]; atau children <option>. Nilai selalu string. */
export function Select({
  options = [],
  placeholder,
  children,
  name,
  id,
  value,
  defaultValue,
  onChange,
  disabled,
  required,
  style,
  ...rest
}) {
  const [inner, setInner] = useState(String(defaultValue ?? ''))
  const current = String(value ?? inner)
  const change = (v) => {
    const next = String(v ?? '')
    setInner(next)
    onChange?.({ target: { value: next, name } })
  }
  const clearable = placeholder !== undefined || children !== undefined
  return (
    <>
      <AntSelect
        id={id}
        value={current === '' ? undefined : current}
        placeholder={placeholder}
        disabled={disabled}
        allowClear={clearable && !required}
        showSearch
        optionFilterProp="label"
        onChange={change}
        options={optionsOf(options, children)}
        style={{ width: '100%', ...style }}
        {...rest}
      />
      {name && <input type="hidden" name={name} value={current} />}
    </>
  )
}

/**
 * Pilihan tunggal dengan Dropdown antd; pemicunya tombol berisi children.
 * options: [{ value, label }]; onChange menerima value apa adanya.
 */
export function MenuSelect({ value, options, onChange, disabled, getPopupContainer, ...rest }) {
  return (
    <Dropdown
      trigger={['click']}
      disabled={disabled}
      getPopupContainer={getPopupContainer}
      menu={{
        // key pakai indeks karena antd tidak menerima key kosong (opsi "Semua")
        items: options.map((o, i) => ({ key: String(i), label: o.label })),
        selectable: true,
        selectedKeys: [String(options.findIndex((o) => o.value === value))],
        onClick: ({ key }) => onChange(options[key].value),
        style: { maxHeight: 280, overflowY: 'auto' }
      }}
    >
      <button type="button" disabled={disabled} {...rest} />
    </Dropdown>
  )
}

const FieldBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  .field-label {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .field-error {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructive};
  }
  .field-hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export function Field({ label, hint, error, htmlFor, className, children }) {
  return (
    <FieldBox className={className}>
      {label && (
        <label htmlFor={htmlFor} className="field-label">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="field-error">{error}</p>
      ) : hint ? (
        <p className="field-hint">{hint}</p>
      ) : null}
    </FieldBox>
  )
}

export function Checkbox({ label, ...rest }) {
  return <AntCheckbox {...rest}>{label}</AntCheckbox>
}

const SwitchLabel = styled.label`
  display: inline-flex;
  cursor: pointer;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  color: ${({ theme }) => theme.colors.ink};
`

/** Switch antd; onChange menerima event-like ({ target: { checked } }). */
export function Switch({ label, name, onChange, defaultChecked, checked, ...rest }) {
  const [inner, setInner] = useState(Boolean(defaultChecked))
  const on = checked ?? inner
  return (
    <SwitchLabel>
      <AntSwitch
        checked={on}
        onChange={(v) => {
          setInner(v)
          onChange?.({ target: { checked: v, name } })
        }}
        {...rest}
      />
      {name && on && <input type="hidden" name={name} value="on" />}
      {label}
    </SwitchLabel>
  )
}

/* ---------- Dialog ---------- */

const DialogEl = styled.dialog`
  margin: auto;
  width: 100%;
  max-width: none;
  background-color: transparent;
  padding: 0;
  padding-inline: 16px;

  &[open] {
    animation: pop 0.18s ease-out;
  }
  &::backdrop {
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
    background-color: color-mix(in oklab, ${({ theme }) => theme.colors.overlay} 45%, transparent);
  }

  ${up.sm} {
    max-width: ${({ $size }) => ({ sm: '440px', md: '560px', lg: '720px' })[$size]};
  }

  .dialog-panel {
    position: relative;
    max-height: 88dvh;
    overflow-y: auto;
    border-radius: 24px;
    background-color: ${({ theme }) => theme.colors.card};
    padding: 24px;
    box-shadow: 0 24px 60px 0 #0e11682e;
  }
  .dialog-head {
    margin-bottom: 16px;
    padding-right: 32px;
  }
  .dialog-title {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .dialog-desc {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .dialog-close {
    position: absolute;
    top: 20px;
    right: 20px;
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    border-radius: 9999px;
    color: ${({ theme }) => theme.colors.subtle};

    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .dialog-close-icon {
    width: 16px;
    height: 16px;
  }
  .dialog-footer {
    margin-top: 24px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
  }
`

export function Dialog({ open, onClose, title, description, children, footer, size = 'md' }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <DialogEl
      ref={ref}
      $size={size}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && (
        <div className="dialog-panel">
          {(title || description) && (
            <div className="dialog-head">
              {title && <h2 className="dialog-title">{title}</h2>}
              {description && <p className="dialog-desc">{description}</p>}
            </div>
          )}
          <button type="button" onClick={onClose} aria-label="Tutup" className="dialog-close">
            <Icon name="x" className="dialog-close-icon" />
          </button>
          {children}
          {footer && <div className="dialog-footer">{footer}</div>}
        </div>
      )}
    </DialogEl>
  )
}

const FormFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`

const FormError = styled.p`
  margin-bottom: 16px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.destructive};
`

/**
 * Dialog formulir generik.
 * fields: [{ name, label, type?: 'text'|'select'|'textarea'|'switch'|'number'|'date'|'password', options, hint, required, wide, placeholder }]
 */
export function FormDialog({
  open,
  onClose,
  title,
  description,
  fields,
  values,
  onSubmit,
  submitLabel = 'Simpan'
}) {
  const [form] = useForm()
  const [error, setError] = useState(null)
  const initialValues = Object.fromEntries(
    fields.map((f) => {
      const value = values?.[f.name]
      if (f.type === 'switch') return [f.name, value === undefined || Boolean(value)]
      if (f.type === 'select')
        return [f.name, value == null || value === '' ? undefined : String(value)]
      return [f.name, value ?? '']
    })
  )
  const finish = (v) => {
    const data = {}
    fields.forEach((f) => {
      data[f.name] = f.type === 'switch' ? Boolean(v[f.name]) : String(v[f.name] ?? '')
    })
    const res = onSubmit(data)
    if (res?.error) setError(res.error)
    else {
      setError(null)
      onClose()
    }
  }
  const { run, formProps } = useFormSubmit(form, finish)
  return (
    <Dialog open={open} onClose={onClose} title={title} description={description}>
      <FForm form={form} initialValues={initialValues} {...formProps}>
        <FieldGrid>
          {fields.map((f) => {
            const common = {
              name: f.name,
              label: f.label,
              extra: f.hint,
              style: f.wide || f.type === 'textarea' ? fullWidth : undefined,
              rules: f.required
                ? [{ required: true, message: `${f.label} wajib diisi` }]
                : undefined
            }
            if (f.type === 'switch') return <FSwitch key={f.name} {...common} />
            if (f.type === 'select') {
              const options = (f.options ?? []).map((o) =>
                typeof o === 'object'
                  ? { value: String(o.value), label: o.label }
                  : { value: o, label: o }
              )
              return <FSelect key={f.name} {...common} options={options} placeholder="Pilih" />
            }
            if (f.type === 'textarea')
              return <FTextArea key={f.name} {...common} placeholder={f.placeholder} />
            return (
              <FInput
                key={f.name}
                {...common}
                type={f.type ?? 'text'}
                placeholder={f.placeholder}
              />
            )
          })}
        </FieldGrid>
        {error && <FormError>{error}</FormError>}
        <FormFooter>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={run}>{submitLabel}</Button>
        </FormFooter>
      </FForm>
    </Dialog>
  )
}

export function ConfirmDelete({ open, onClose, what, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="sm"
      title={`Hapus ${what}?`}
      description="Data yang dihapus tidak bisa dikembalikan."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            Hapus
          </Button>
        </>
      }
    />
  )
}

/* ---------- Tab, judul, kosong ---------- */

// Jarak bawaan 16px ke bagian di bawahnya; `flush` bila jaraknya sudah diatur elemen di sekitarnya.
const SegmentBar = styled.div`
  margin-bottom: ${({ $flush }) => ($flush ? 0 : 16)}px;
  display: flex;
  border-radius: 21px;
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 4px;

  .segment-item {
    display: flex;
    flex: 1 1 0%;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    border-radius: 17px;
    padding-inline: 12px;
    height: ${({ $size }) => ($size === 'lg' ? 34 : 32)}px;
    font-size: ${({ $size }) => ($size === 'lg' ? 14 : 13)}px;
    ${({ $size }) =>
      $size === 'lg' &&
      css`
        line-height: ${1.25 / 0.875};
      `}
    ${transition}
    color: ${({ theme }) => theme.colors.subtle};

    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.ink};
      }
    }

    &.is-on {
      background-color: ${({ theme }) => theme.colors.raised};
      font-weight: 600;
      color: ${({ theme }) => theme.colors.ink};
      box-shadow: 0 1px 3px 0 #0e11681a;
    }
  }
`

/** Tab segmen. items: [{ key, label, to? }]; size: 'sm' | 'lg' */
export function Segment({ items, value, onChange, className, size = 'sm', flush = false }) {
  return (
    <SegmentBar className={className} $size={size} $flush={flush}>
      {items.map((i) => {
        const on = i.key === value
        const c = cx('segment-item', on && 'is-on')
        return i.to ? (
          <Link key={i.key} to={i.to} replace aria-selected={on} className={c}>
            {i.label}
          </Link>
        ) : (
          <button
            key={i.key}
            type="button"
            aria-selected={on}
            onClick={() => onChange(i.key)}
            className={c}
          >
            {i.label}
          </button>
        )
      })}
    </SegmentBar>
  )
}

const SectionHeadBox = styled.div`
  margin-bottom: 12px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;

  .section-head-text {
    min-width: 0;
  }
  .section-head-title {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: ${({ theme }) => theme.colors.ink};
  }
  .section-head-sub {
    margin-top: 2px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .section-head-action {
    flex-shrink: 0;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
`

export const SectionHead = ({ title, sub, action, className }) => (
  <SectionHeadBox className={className}>
    <div className="section-head-text">
      <h2 className="section-head-title">{title}</h2>
      {sub && <p className="section-head-sub">{sub}</p>}
    </div>
    {action && <div className="section-head-action">{action}</div>}
  </SectionHeadBox>
)

const EmptyBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 24px;
  text-align: center;

  .empty-image {
    height: 120px;
  }
  .empty-title {
    margin-top: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .empty-body {
    margin-top: 4px;
    max-width: 360px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .empty-action {
    margin-top: 16px;
  }
`

export function Empty({ title, body, pose = 'mikir', children }) {
  return (
    <EmptyBox>
      <Rumbi pose={pose} className="empty-image" />
      <p className="empty-title">{title}</p>
      {body && <p className="empty-body">{body}</p>}
      {children && <div className="empty-action">{children}</div>}
    </EmptyBox>
  )
}

/** Baca/tulis query string; mengganti filter selalu mereset halaman. */
export function useQuery() {
  const [params, setParams] = useSearchParams()
  const { pathname } = useLocation()
  const get = (k, d = '') => params.get(k) ?? d
  const set = (patch, { keepPage = false } = {}) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    if (!keepPage) next.delete('hal')
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const href = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    const q = next.toString()
    return q ? `${pathname}?${q}` : pathname
  }
  return { get, set, href }
}

export { Link }
