import api from '../api'
import { unwrap, unwrapPage } from '../request'

export const dailyQuizService = {
  gradeOptions: () => unwrap(api.get('/daily-quizzes/grade-options')),
  generate: (payload) => unwrap(api.post('/daily-quizzes', payload)),
  open: (id) => unwrap(api.post(`/daily-quizzes/${id}/open`)),
  submit: (id, payload) => unwrap(api.post(`/daily-quizzes/${id}/submit`, payload)),
  review: (id) => unwrap(api.get(`/daily-quizzes/${id}/review`)),
  history: (params) => unwrapPage(api.get('/student/daily-quizzes', { params })),
  stats: (params) => unwrap(api.get('/student/daily-quizzes/stats', { params })),
  prizes: (params) => unwrap(api.get('/daily-quiz-prizes', { params })),
  getSettings: () => unwrap(api.get('/daily-quiz-settings')),
  updateSettings: (payload) => unwrap(api.put('/daily-quiz-settings', payload))
}
