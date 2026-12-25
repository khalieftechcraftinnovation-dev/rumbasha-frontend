// Halaman awal tiap peran setelah login.
export const homeFor = (user) =>
  ({ super_admin: '/admin', admin: '/admin', student: '/student' })[user?.role] ?? '/dashboard'

const AREA_ROLES = { '/admin': ['admin', 'super_admin'], '/student': ['student'] }

// Hanya terima path internal sebagai tujuan redirect. Dengan `user`, path area lain
// (mis. /admin saat yang login siswa) ditolak supaya tidak berakhir di halaman awal situs.
export function safeNext(next, user) {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return null
  if (!user) return next
  const area = Object.keys(AREA_ROLES).find(
    (a) => next === a || next.startsWith(`${a}/`) || next.startsWith(`${a}?`)
  )
  return area && !AREA_ROLES[area].includes(user.role) ? null : next
}
