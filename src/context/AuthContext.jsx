import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { authService } from '@/services'
import { storage } from '@/utils/storage'

const AuthContext = createContext(null)

// Backend mengirim `real_name`, sedangkan UI membaca `name`.
const withName = (user) => user && { ...user, name: user.name ?? user.real_name }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => withName(storage.getUser()))
  const [loading, setLoading] = useState(false)
  // Logout atas kemauan sendiri: halaman login tidak membawa ?next= (lihat ProtectedRoute)
  const [signedOut, setSignedOut] = useState(false)

  const login = useCallback(async ({ identifier, password, remember }) => {
    setLoading(true)
    try {
      const res = await authService.login({
        username: identifier,
        password,
        remember_me: remember
      })
      storage.setAuth(res, remember)
      const profile = withName(res.user)
      setSignedOut(false)
      setUser(profile)
      return profile
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    const refreshToken = storage.getRefreshToken()
    // Pencabutan di server tidak ditunggu: sesi lokal tetap berakhir walau request gagal
    if (refreshToken) authService.logout(refreshToken).catch(() => {})
    storage.clearAuth()
    setSignedOut(true)
    setUser(null)
  }, [])
  const clearSignedOut = useCallback(() => setSignedOut(false), [])

  // Logout otomatis bila API mengembalikan 401
  useEffect(() => {
    const handler = () => setUser(null)
    window.addEventListener('rumbasha:unauthorized', handler)
    return () => window.removeEventListener('rumbasha:unauthorized', handler)
  }, [])

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, loading, login, logout, signedOut, clearSignedOut }),
    [user, loading, login, logout, signedOut, clearSignedOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
