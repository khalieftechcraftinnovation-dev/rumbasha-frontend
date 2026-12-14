// Halaman awal tiap peran setelah login.
export const homeFor = (user) =>
  ({ super_admin: '/admin', admin: '/admin', student: '/student' })[user?.role] ?? '/dashboard'

// Hanya terima path internal sebagai tujuan redirect.
export const safeNext = (next) =>
  next && next.startsWith('/') && !next.startsWith('//') ? next : null
