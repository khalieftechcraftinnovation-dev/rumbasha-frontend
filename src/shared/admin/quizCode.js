import * as db from '@/shared/store'

export const randomCode = () =>
  Array.from(
    { length: 6 },
    () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(32 * Math.random())]
  ).join('')

export const hasCode = (q) => ['ujikom', 'tryout'].includes(q.detail.kind)

export const setCode = (quiz, code) =>
  db.update('quizzes', quiz.id, { code, detail: { ...quiz.detail, accessCode: code } })
