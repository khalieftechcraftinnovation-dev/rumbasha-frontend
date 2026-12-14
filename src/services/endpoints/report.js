import api from '../api'
import { unwrap, unwrapPage } from '../request'

export const quizReportService = {
  list: (params) => unwrapPage(api.get('/quiz-reports', { params })),
  overview: (params) => unwrap(api.get('/quiz-reports/overview', { params })),
  get: (id, params) => unwrapPage(api.get(`/quiz-reports/${id}`, { params })),
  questions: (id) => unwrap(api.get(`/quiz-reports/${id}/questions`)),
  getSettings: () => unwrap(api.get('/quiz-report-settings')),
  updateSettings: (payload) => unwrap(api.put('/quiz-report-settings', payload))
}

export const dailyQuizReportService = {
  list: (params) => unwrapPage(api.get('/daily-quiz-reports', { params })),
  student: (id, params) => unwrap(api.get(`/daily-quiz-reports/students/${id}`, { params }))
}

export const logReportService = {
  send: (payload) => unwrap(api.post('/log-reports', payload))
}
