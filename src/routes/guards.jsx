import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '@/context/AuthContext'

import { homeFor, safeNext } from './home'

/**
 * Hanya untuk user yang sudah login. Sama seperti situs asli:
 * tamu diarahkan ke /login?next=<path asal>.
 */
export function ProtectedRoute({ roles }) {
  const { isAuthenticated, user, signedOut, clearSignedOut } = useAuth()
  const location = useLocation()

  // Flag logout cukup berlaku untuk satu pengalihan ke /login
  useEffect(() => {
    if (signedOut && !isAuthenticated) clearSignedOut()
  }, [signedOut, isAuthenticated, clearSignedOut])

  if (!isAuthenticated) {
    // Setelah logout manual tidak ada ?next=: yang login berikutnya bisa saja beda peran
    if (signedOut) return <Navigate to="/login" replace />
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/login?next=${next}`} replace />
  }
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return <Outlet />
}

/** Hanya untuk tamu (belum login), mis. halaman /login. */
export function GuestRoute() {
  const { isAuthenticated, user } = useAuth()
  const { search } = useLocation()
  if (!isAuthenticated) return <Outlet />
  return (
    <Navigate
      to={safeNext(new URLSearchParams(search).get('next'), user) ?? homeFor(user)}
      replace
    />
  )
}
