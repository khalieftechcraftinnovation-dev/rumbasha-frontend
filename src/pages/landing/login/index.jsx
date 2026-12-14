import styled from 'styled-components'

import { AppLogo, LinkButton, Rumbi } from '@/components/app-ui'
import { WA_URL } from '@/content/common'
import { LOGIN_UI } from '@/content/quiz'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import useLocalized from '@/hooks/useLocalized'
import { up } from '@/styles/theme'

import DemoAccounts from './components/DemoAccounts'
import LoginForm from './forms/LoginForm'
import useLoginForm from './hooks/useLoginForm'

const Wrapper = styled.div`
  display: grid;
  min-height: 100dvh;

  ${up.lg} {
    grid-template-columns: 640fr 800fr;
  }

  .aside {
    position: relative;
    display: none;
    flex-direction: column;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    padding: 40px;

    ${up.lg} {
      display: flex;
    }
  }

  .aside-figure {
    display: grid;
    flex: 1;
    place-items: center;
  }

  .aside-rumbi {
    height: 260px;
  }

  .aside-title {
    max-width: 420px;
    font-size: 22px;
    font-weight: 600;
    line-height: 1.375;
    color: ${({ theme }) => theme.colors.ink};
  }

  .aside-sub {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }

  .main {
    display: flex;
    flex-direction: column;
    padding: 32px 24px;

    ${up.lg} {
      align-items: center;
      justify-content: center;
    }
  }

  .mobile-logo {
    ${up.lg} {
      display: none;
    }
  }

  .box {
    margin-top: 40px;
    width: 100%;
    max-width: 360px;

    ${up.lg} {
      margin-top: 0;
    }
  }

  .title {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.ink};

    ${up.lg} {
      text-align: center;
    }
  }

  .subtitle {
    margin-top: 8px;
    margin-bottom: 28px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};

    ${up.lg} {
      text-align: center;
    }
  }

  .content {
    width: 100%;
  }

  .divider {
    margin-block: 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};

    span {
      height: 1px;
      flex: 1;
      background-color: ${({ theme }) => theme.colors.appBorder};
    }
  }

  .help {
    margin-top: 20px;
    text-align: center;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};

    a {
      font-weight: 600;
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`

export default function LoginPage() {
  useDocumentTitle('login')
  const { l } = useLocalized()
  const form = useLoginForm()

  return (
    <Wrapper>
      <aside className="aside">
        <AppLogo width={190} />
        <div className="aside-figure">
          <Rumbi pose="baca" className="aside-rumbi" />
        </div>
        <p className="aside-title">{l(LOGIN_UI.asideTitle)}</p>
        <p className="aside-sub">{l(LOGIN_UI.asideSub)}</p>
      </aside>

      <main className="main">
        <div className="mobile-logo">
          <AppLogo width={160} />
        </div>
        <div className="box">
          <h1 className="title">{l(LOGIN_UI.title)}</h1>
          <p className="subtitle">{l(LOGIN_UI.sub)}</p>
          <div className="content">
            <LoginForm form={form} />

            <div className="divider">
              <span />
              {l(LOGIN_UI.or)}
              <span />
            </div>

            <LinkButton to="/trial" variant="outline" size="lg" block>
              {l(LOGIN_UI.tryQuiz)}
            </LinkButton>

            <DemoAccounts
              onPick={(acc) => {
                form.setEmail(acc.email)
                form.setPassword(acc.password)
              }}
            />

            <p className="help">
              {l(LOGIN_UI.needHelp)}{' '}
              <a href={WA_URL} target="_blank" rel="noreferrer">
                {l(LOGIN_UI.chatAdmin)}
              </a>
            </p>
          </div>
        </div>
      </main>
    </Wrapper>
  )
}
