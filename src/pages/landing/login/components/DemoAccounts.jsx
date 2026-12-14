import styled from 'styled-components'

import { DEMO_ACCOUNTS, LOGIN_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  margin-top: 24px;
  border-radius: 16px;
  border: 1px dashed #c9cbe0;
  background-color: ${({ theme }) => theme.colors.sidebar};
  padding: 16px;

  .demo-title {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.025em;
    color: ${({ theme }) => theme.colors.subtle};
  }

  .demo-list {
    margin-top: 8px;
    display: grid;
    gap: 8px;

    ${up.sm} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .demo-item {
    border-radius: 12px;
    background-color: ${({ theme }) => theme.colors.white};
    padding: 8px 12px;
    text-align: left;
    font-size: 13px;
    box-shadow: 0 1px 3px 0 #0e11681a;
    transition: box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1);

    ${hover} {
      &:hover {
        box-shadow:
          0 0 0 2px rgb(63 65 151 / 0.3),
          0 1px 3px 0 #0e11681a;
      }
    }
  }

  .demo-role {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }

  .demo-email {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .demo-email,
  .demo-pass {
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function DemoAccounts({ onPick }) {
  const { l } = useLocalized()

  return (
    <Wrapper>
      <p className="demo-title">{l(LOGIN_UI.demoTitle)}</p>
      <div className="demo-list">
        {DEMO_ACCOUNTS.map((acc) => (
          <button key={acc.role} type="button" className="demo-item" onClick={() => onPick(acc)}>
            <span className="demo-role">{l(LOGIN_UI.roles[acc.role])}</span>
            <span className="demo-email">{acc.email}</span>
            <span className="demo-pass">
              {l(LOGIN_UI.demoPass)}: {acc.password}
            </span>
          </button>
        ))}
      </div>
    </Wrapper>
  )
}
