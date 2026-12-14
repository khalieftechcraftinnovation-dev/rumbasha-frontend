import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import useLocalized from '@/hooks/useLocalized'
import { hover } from '@/styles/theme'

// nav text-[13px] text-muted · link hover:text-orange · pemisah "›" mx-2 · item terakhir font-semibold text-navy
const Nav = styled.nav`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};

  a {
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.orange};
      }
    }
  }
  .sep {
    margin-inline: 8px;
  }
  .cur {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
  }
`

const HOME = { id: 'Beranda', en: 'Home' }

/** items: [{ label, to? }] — label boleh string atau { id, en }. "Beranda" otomatis di depan. */
export default function Breadcrumbs({ items = [], className, style }) {
  const { l } = useLocalized()
  const all = [{ label: HOME, to: '/' }, ...items]
  return (
    <Nav aria-label="Breadcrumb" className={className} style={style}>
      {all.map((item, i) => {
        const last = i === all.length - 1
        const label = l(item.label)
        return (
          <Fragment key={`${i}-${typeof item.label === 'string' ? item.label : item.label.id}`}>
            {i > 0 && <span className="sep">›</span>}
            {last || !item.to ? (
              <span className={last ? 'cur' : undefined}>{label}</span>
            ) : (
              <Link to={item.to}>{label}</Link>
            )}
          </Fragment>
        )
      })}
    </Nav>
  )
}
