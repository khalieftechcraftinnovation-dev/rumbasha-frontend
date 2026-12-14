import { useCallback, useEffect, useState, useTransition } from 'react'

import { gradeTrial, pickQuestions, QUIZ_SECONDS } from '@/services/quiz'

/** State, timer, penilaian, dan reset satu sesi quiz. */
export default function useQuizSession() {
  const [questions, setQuestions] = useState(() => pickQuestions())
  const [lead, setLead] = useState(null)
  const [deadline, setDeadline] = useState(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [now, setNow] = useState(null)
  const [grading, startGrading] = useTransition()

  useEffect(() => {
    const t0 = setTimeout(() => setNow(Date.now()), 0)
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => {
      clearTimeout(t0)
      clearInterval(id)
    }
  }, [])

  const remaining =
    now === null || deadline === null ? null : Math.max(0, Math.floor((deadline - now) / 1000))

  const finish = useCallback(() => {
    startGrading(async () => setResult(await gradeTrial(questions, answers)))
  }, [questions, answers])

  useEffect(() => {
    if (remaining === 0 && !result && !grading) finish()
  }, [remaining]) // eslint-disable-line react-hooks/exhaustive-deps

  const restart = () => {
    setQuestions(pickQuestions())
    setLead(null)
    setDeadline(null)
    setIndex(0)
    setAnswers({})
    setResult(null)
    window.scrollTo(0, 0)
  }

  // Mulai menghitung mundur setelah data calon murid tersimpan
  const start = (info) => {
    setLead(info)
    setDeadline(Date.now() + QUIZ_SECONDS * 1000)
  }

  return {
    questions,
    lead,
    index,
    setIndex,
    answers,
    setAnswers,
    result,
    grading,
    remaining,
    start,
    finish,
    restart
  }
}
