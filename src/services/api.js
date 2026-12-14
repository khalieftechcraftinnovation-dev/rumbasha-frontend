import axios from 'axios'

import i18n from '@/i18n'
import { storage } from '@/utils/storage'

import { mockAdapter } from './mock/mockAdapter'

const baseURL = import.meta.env.VITE_API_BASE_URL
export const USE_MOCK = !baseURL

// Endpoint yang 401-nya bukan berarti access token kedaluwarsa.
const NO_REFRESH = ['/auth/login', '/auth/refresh', '/auth/logout', '/auth/forgot-password']

/**
 * Instance axios utama.
 * - Bila VITE_API_BASE_URL kosong, request dilayani oleh mock adapter lokal (src/services/mock).
 * - Token auth & bahasa aktif otomatis disisipkan ke header.
 * - Access token yang kedaluwarsa (401) ditukar lewat /auth/refresh lalu request diulang.
 * - Content-Type tidak dipatok: axios mengisinya sendiri (JSON atau multipart).
 */
const api = axios.create({
  baseURL: baseURL || '/api',
  timeout: 15000,
  headers: { Accept: 'application/json' },
  ...(USE_MOCK ? { adapter: mockAdapter } : {})
})

api.interceptors.request.use((config) => {
  const token = storage.getToken()
  if (token && !config.headers.Authorization) config.headers.Authorization = `Bearer ${token}`
  config.headers['Accept-Language'] = (i18n.resolvedLanguage || 'id').slice(0, 2)
  return config
})

const endSession = () => {
  storage.clearAuth()
  window.dispatchEvent(new Event('rumbasha:unauthorized'))
}

// Refresh token hanya sekali pakai, jadi tidak boleh ada dua refresh berjalan bersamaan:
// `refreshing` menjaga satu tab, Web Locks menjaga antar tab.
let refreshing = null
const withLock = (task) =>
  navigator.locks ? navigator.locks.request('rumbasha:refresh', task) : task()

const refreshSession = (staleToken) => {
  refreshing ??= withLock(async () => {
    // Sudah diperbarui oleh request atau tab lain
    const current = storage.getToken()
    if (current !== staleToken) return current

    const refreshToken = storage.getRefreshToken()
    if (!refreshToken) return null

    const res = await api.post('/auth/refresh', { refresh_token: refreshToken })
    // Buang hasilnya bila user logout selagi refresh berjalan
    if (storage.getRefreshToken() !== refreshToken) return null
    storage.setTokens(res.data.data)
    return res.data.data.access_token
  }).finally(() => {
    refreshing = null
  })
  return refreshing
}

// Error dari request blob juga berbentuk blob, jadi dibaca dulu agar pesannya terbaca.
const readBody = async (data) => {
  if (!(data instanceof Blob)) return data
  try {
    return JSON.parse(await data.text())
  } catch {
    return undefined
  }
}

const toApiError = async (error) => {
  const body = await readBody(error.response?.data)
  return {
    status: error.response?.status,
    message: body?.message || error.message || 'Network error',
    errors: body?.errors ?? [], // [{ field, column, row, message }]
    raw: error
  }
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error
    const sentToken = String(config?.headers?.Authorization ?? '').replace('Bearer ', '')

    if (
      response?.status === 401 &&
      sentToken &&
      !config.retried &&
      !NO_REFRESH.includes(config.url)
    ) {
      let token = null
      try {
        token = await refreshSession(sentToken)
      } catch (refreshError) {
        // Gangguan jaringan atau server: sesi dipertahankan
        const status = refreshError.status
        if (!status || status >= 500) return Promise.reject(refreshError)
      }
      if (token) {
        config.retried = true
        config.headers.Authorization = `Bearer ${token}`
        return api(config)
      }
      endSession()
    }

    return Promise.reject(await toApiError(error))
  }
)

export default api
