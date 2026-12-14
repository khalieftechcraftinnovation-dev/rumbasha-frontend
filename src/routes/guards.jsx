import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '@/context/AuthContext'

import { homeFor, safeNext } from './home'

/**
 * Hanya untuk user yang sudah login. Sama seperti situs asli:
 * tamu diarahkan ke /login?next=<path asal>.
 */
export function ProtectedRoute({ roles }) {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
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
    <Navigate to={safeNext(new URLSearchParams(search).get('next')) ?? homeFor(user)} replace />
  )
}
