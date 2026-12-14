import api from '../api'
import { unwrap, unwrapPage } from '../request'

/** Quiz percobaan di landing page (tanpa login). */
export const publicTrialQuizService = {
  grades: () => unwrap(api.get('/public/trial-quiz/grades')),
  questions: (gradeId) =>
    unwrap(api.get('/public/trial-quiz/questions', { params: { grade_id: gradeId } })),
  submit: (payload) => unwrap(api.post('/public/trial-quiz/submit', payload))
}

export const trialQuizService = {
  questions: (params) => unwrap(api.get('/trial-quiz/questions', { params })),
  getQuestion: (id) => unwrap(api.get(`/trial-quiz/questions/${id}`)),
  createQuestion: (payload) => unwrap(api.post('/trial-quiz/questions', payload)),
  updateQuestion: (id, payload) => unwrap(api.put(`/trial-quiz/questions/${id}`, payload)),
  removeQuestion: (id) => unwrap(api.delete(`/trial-quiz/questions/${id}`)),
  attempts: (params) => unwrapPage(api.get('/trial-quiz/attempts', { params })),
  attemptSummary: (params) => unwrap(api.get('/trial-quiz/attempts/summary', { params }))
}
