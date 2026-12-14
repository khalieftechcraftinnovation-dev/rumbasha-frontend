import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { cx, Icon } from '@/shared/ui'
import { hover } from '@/styles/theme'

const Wrapper = styled.nav`
  margin-inline: calc(4px * -1);
  gap: 4px;
  padding-inline: 4px;
  padding-bottom: 2px;
  display: flex;
  scrollbar-width: none;
  align-items: center;
  overflow-x: auto;
  .crumb-label {
    font-size: 10px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.faint};
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .crumb-value {
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }
  .crumb-value.is-current {
    color: ${({ theme }) => theme.colors.primary};
  }
  .crumb-value.is-other {
    color: ${({ theme }) => theme.colors.ink};
  }
  .crumb-item {
    gap: 4px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  .crumb-sep {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.faint};
  }

  .crumb {
    display: flex;
    flex-shrink: 0;
    flex-direction: column;
    border-radius: 12px;
    padding: 4px 8px;
    line-height: 1.25;
  }
  .crumb.is-current {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  ${hover} {
    .crumb.is-link:hover {
      background-color: ${({ theme }) => theme.colors.surface};
    }
  }
`

/** Jejak hirarki; item terakhir ditandai. */
export default function Crumbs({ items }) {
  return (
    <Wrapper aria-label="Hirarki materi">
      {items.map(([label, value, to], i) => {
        const current = i === items.length - 1
        const body = (
          <>
            <span className="crumb-label">{label}</span>
            <span className={cx('crumb-value', current ? 'is-current' : 'is-other')}>{value}</span>
          </>
        )
        const cls = cx('crumb', current && 'is-current', to && 'is-link')
        return (
          <span key={label} className="crumb-item">
            {i > 0 && <Icon name="chevron-right" className="crumb-sep" />}
            {to ? (
              <Link to={to} className={cls}>
                {body}
              </Link>
            ) : (
              <span className={cls}>{body}</span>
            )}
          </span>
        )
      })}
    </Wrapper>
  )
}
