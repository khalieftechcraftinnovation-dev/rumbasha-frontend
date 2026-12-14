import api from '../api'
import { unwrap, unwrapPage } from '../request'

export const taskService = {
  list: (params) => unwrapPage(api.get('/tasks', { params })),
  get: (id) => unwrap(api.get(`/tasks/${id}`)),
  create: (payload) => unwrap(api.post('/tasks', payload)),
  updateStatus: (id, payload) => unwrap(api.patch(`/tasks/${id}/status`, payload))
}
