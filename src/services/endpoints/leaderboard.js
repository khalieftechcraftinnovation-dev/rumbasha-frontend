import api from '../api'
import { unwrapPage } from '../request'

export const leaderboardService = {
  dailyQuiz: (params) => unwrapPage(api.get('/leaderboards/daily-quiz', { params })),
  quiz: (id, params) => unwrapPage(api.get(`/leaderboards/quizzes/${id}`, { params }))
}
