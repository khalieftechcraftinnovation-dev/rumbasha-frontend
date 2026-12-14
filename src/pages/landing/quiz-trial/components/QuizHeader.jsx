import { AppLogo, LinkButton } from '@/components/app-ui'
import { QUIZ_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'

import { HeaderBar, HeaderInner, HeaderNav, NavText } from '../styles'

// Di aslinya diberi "hidden sm:inline-flex", tetapi .inline-flex menang urutan CSS -> tombol selalu tampil.
const RegisterBtn = LinkButton

export default function QuizHeader() {
  const { l } = useLocalized()
  return (
    <HeaderBar>
      <HeaderInner>
        <AppLogo width={96} />
        <HeaderNav>
          <NavText to="/pricing" $hideMobile>
            {l(QUIZ_UI.navPricing)}
          </NavText>
          <NavText to="/login">{l(QUIZ_UI.navLogin)}</NavText>
          <RegisterBtn to="/pricing" variant="accent" size="sm">
            {l(QUIZ_UI.navRegister)}
          </RegisterBtn>
        </HeaderNav>
      </HeaderInner>
    </HeaderBar>
  )
}
