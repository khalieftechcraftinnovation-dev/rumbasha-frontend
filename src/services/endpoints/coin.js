import api from '../api'
import { removeMany, unwrap } from '../request'

export const coinPackageService = {
  list: (params) => unwrap(api.get('/coin-packages', { params })),
  get: (id) => unwrap(api.get(`/coin-packages/${id}`)),
  create: (payload) => unwrap(api.post('/coin-packages', payload)),
  update: (id, payload) => unwrap(api.put(`/coin-packages/${id}`, payload)),
  removeMany: (ids) => removeMany('/coin-packages', ids)
}

export const coinService = {
  /** payload: { coin_package_id, student_ids, note, request_id } */
  topUp: (payload) => unwrap(api.post('/coin-topups', payload)),
  myTransactions: () => unwrap(api.get('/student/coin-transactions')),
  studentTransactions: (studentId) => unwrap(api.get(`/students/${studentId}/coin-transactions`))
}
