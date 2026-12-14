import { Badge } from '@/components/app-ui'
import { QUIZ_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'

import { C } from '../constants'
import LeadForm from '../forms/LeadForm'
import { FormCard, IntroMain, IntroRumbi, IntroText } from '../styles'

export default function IntroPhase({ onStart }) {
  const { l } = useLocalized()

  return (
    <IntroMain>
      <IntroText>
        <Badge>{l(QUIZ_UI.badge)}</Badge>
        <h1>{l(QUIZ_UI.title)}</h1>
        <p>{l(QUIZ_UI.intro)}</p>
        <IntroRumbi pose="hai" />
      </IntroText>
      <FormCard>
        <p>{l(QUIZ_UI.formTitle)}</p>
        <p>
          {l(QUIZ_UI.required)} <span style={{ color: C.destructive }}>*</span>{' '}
          {l(QUIZ_UI.requiredTail)}
        </p>
        <LeadForm onDone={onStart} />
      </FormCard>
    </IntroMain>
  )
}
