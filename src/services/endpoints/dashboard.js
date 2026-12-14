import api from '../api'
import { unwrap } from '../request'

export const adminDashboardService = {
  summary: () => unwrap(api.get('/admin/dashboard/summary')),
  dailyQuizTrend: (params) => unwrap(api.get('/admin/dashboard/daily-quiz-trend', { params })),
  search: (q) => unwrap(api.get('/admin/dashboard/search', { params: { q } }))
}
