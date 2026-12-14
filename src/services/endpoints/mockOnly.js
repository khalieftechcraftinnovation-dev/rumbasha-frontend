// Endpoint yang hanya ada di mock: belum tersedia di Swagger backend.
import api from '../api'

const body = (promise) => promise.then((res) => res.data)

export const leadService = {
  submit: (payload) => body(api.post('/leads', payload))
}

export const dashboardService = {
  get: () => body(api.get('/dashboard'))
}
