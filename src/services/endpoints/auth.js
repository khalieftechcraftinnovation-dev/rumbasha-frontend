import { storage } from '@/utils/storage'

import api from '../api'
import { unwrap, unwrapPage } from '../request'

export const authService = {
  /** payload: { username, password, remember_me }. username boleh email atau no. HP. */
  login: (payload) => unwrap(api.post('/auth/login', payload)),
  me: () => unwrap(api.get('/auth/me')),
  refresh: (refreshToken) => unwrap(api.post('/auth/refresh', { refresh_token: refreshToken })),
  logout: (refreshToken) => {
    // Token dibaca sekarang: sesi lokal biasanya sudah dihapus saat request benar-benar dikirim
    const token = storage.getToken()
    return unwrap(
      api.post(
        '/auth/logout',
        { refresh_token: refreshToken },
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      )
    )
  },
  /** payload: { current_password, new_password, remember_me }. Response berisi sesi baru. */
  changePassword: (payload) => unwrap(api.post('/auth/change-password', payload)),
  /** payload: { identifier, contact, note } */
  forgotPassword: (payload) => unwrap(api.post('/auth/forgot-password', payload))
}

export const passwordResetService = {
  list: (params) => unwrapPage(api.get('/password-reset-requests', { params })),
  counts: (params) => unwrap(api.get('/password-reset-requests/counts', { params })),
  get: (id) => unwrap(api.get(`/password-reset-requests/${id}`)),
  /** payload: { new_password, note } */
  resolve: (id, payload) => unwrap(api.post(`/password-reset-requests/${id}/resolve`, payload)),
  /** payload: { note } */
  reject: (id, payload) => unwrap(api.post(`/password-reset-requests/${id}/reject`, payload))
}
