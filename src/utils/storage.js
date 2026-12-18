// Pembungkus localStorage/sessionStorage yang aman (try/catch)
const TOKEN_KEY = 'rumbasha_token'
const USER_KEY = 'rumbasha_user'
const REFRESH_KEY = 'rumbasha_refresh_token'

const safe = (fn, fallback = null) => {
  try {
    return fn()
  } catch {
    return fallback
  }
}

const pick = (remember) => (remember ? window.localStorage : window.sessionStorage)

export const storage = {
  getToken: () => safe(() => localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)),
  getUser: () =>
    safe(() => {
      const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY)
      return raw ? JSON.parse(raw) : null
    }),
  /** Sesi disimpan permanen ("Ingat saya") atau hanya selama tab terbuka. */
  isRemembered: () => safe(() => localStorage.getItem(REFRESH_KEY) !== null, false),
  getRefreshToken: () =>
    safe(() => localStorage.getItem(REFRESH_KEY) || sessionStorage.getItem(REFRESH_KEY)),
  setAuth: ({ access_token, refresh_token, user }, remember = true) =>
    safe(() => {
      const s = pick(remember)
      s.setItem(TOKEN_KEY, access_token)
      s.setItem(REFRESH_KEY, refresh_token)
      s.setItem(USER_KEY, JSON.stringify(user))
    }),
  /** Ganti pasangan token di tempat sesi ini disimpan. */
  setTokens: ({ access_token, refresh_token }) =>
    safe(() => {
      const s = pick(localStorage.getItem(REFRESH_KEY) !== null)
      s.setItem(TOKEN_KEY, access_token)
      s.setItem(REFRESH_KEY, refresh_token)
    }),
  clearAuth: () =>
    safe(() => {
      ;[localStorage, sessionStorage].forEach((s) => {
        s.removeItem(TOKEN_KEY)
        s.removeItem(USER_KEY)
        s.removeItem(REFRESH_KEY)
      })
    })
}
