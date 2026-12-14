import api from '../api'
import { removeMany, unwrap } from '../request'

export const planService = {
  list: (params) => unwrap(api.get('/subscription-plans', { params })),
  get: (id) => unwrap(api.get(`/subscription-plans/${id}`)),
  create: (payload) => unwrap(api.post('/subscription-plans', payload)),
  update: (id, payload) => unwrap(api.put(`/subscription-plans/${id}`, payload)),
  removeMany: (ids) => removeMany('/subscription-plans', ids)
}

export const subscriptionService = {
  assign: (payload) => unwrap(api.post('/student-subscriptions', payload)),
  cancel: (id, payload) => unwrap(api.post(`/student-subscriptions/${id}/cancel`, payload)),
  studentAccess: (studentId) => unwrap(api.get(`/students/${studentId}/access`)),
  setAccessOverrides: (payload) => unwrap(api.put('/student-access-overrides', payload))
}
