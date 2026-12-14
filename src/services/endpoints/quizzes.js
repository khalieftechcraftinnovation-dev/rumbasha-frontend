import api from '../api'
import { removeMany, unwrap, unwrapPage } from '../request'

export const quizService = {
  list: (params) => unwrapPage(api.get('/quizzes', { params })),
  scheduleCounts: (params) => unwrap(api.get('/quizzes/schedule-counts', { params })),
  bundles: (params) => unwrapPage(api.get('/quiz-bundles', { params })),
  get: (id) => unwrap(api.get(`/quizzes/${id}`)),
  create: (payload) => unwrap(api.post('/quizzes', payload)),
  update: (id, payload) => unwrap(api.put(`/quizzes/${id}`, payload)),
  removeMany: (ids) => removeMany('/quizzes', ids),
  accessCode: (id) => unwrap(api.get(`/quizzes/${id}/access-code`)),
  open: (id, payload) => unwrap(api.post(`/quizzes/${id}/open`, payload)),
  submit: (id, payload) => unwrap(api.post(`/quizzes/${id}/submit`, payload)),
  review: (id) => unwrap(api.get(`/quizzes/${id}/review`))
}

export const studentQuizService = {
  upcoming: (params) => unwrapPage(api.get('/student/quizzes/upcoming', { params })),
  history: (params) => unwrapPage(api.get('/student/quizzes/history', { params })),
  stats: (params) => unwrap(api.get('/student/quizzes/stats', { params })),
  announcements: (params) => unwrapPage(api.get('/student/quiz-announcements', { params }))
}

export const rumathService = {
  createSession: (payload) => unwrap(api.post('/rumath/sessions', payload))
}
