import useDocumentTitle from '@/hooks/useDocumentTitle'

import IntroPhase from './components/IntroPhase'
import QuestionPhase from './components/QuestionPhase'
import QuizHeader from './components/QuizHeader'
import ResultPhase from './components/ResultPhase'
import useQuizSession from './hooks/useQuizSession'
import { Page } from './styles'

// <Page> dan <QuizHeader> sengaja tetap di sini agar tidak di-mount ulang antar fase.
export default function QuizTrialPage() {
  useDocumentTitle('quiz')
  const session = useQuizSession()

  if (!session.lead) {
    return (
      <Page>
        <QuizHeader />
        <IntroPhase onStart={session.start} />
      </Page>
    )
  }

  if (session.result) {
    return (
      <Page>
        <QuizHeader />
        <ResultPhase result={session.result} onRestart={session.restart} />
      </Page>
    )
  }

  return (
    <Page>
      <QuizHeader />
      <QuestionPhase session={session} />
    </Page>
  )
}
