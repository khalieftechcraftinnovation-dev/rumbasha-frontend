export const ROLE_LABEL = {
  student: 'Siswa',
  tutor: 'Tutor',
  admin: 'Admin',
  super_admin: 'Super Admin'
}

export { errorText, PER_PAGE, STATUS_OPTIONS } from '@/shared/admin/apiHelpers'

/** Aturan backend: super admin mengelola semua akun, admin hanya tutor & siswa. */
export const manageableRoles = (actor) =>
  actor?.role === 'super_admin' ? Object.keys(ROLE_LABEL) : ['student', 'tutor']

/** Backend tidak menyimpan avatar, jadi gambarnya diturunkan dari id supaya tetap sama. */
export const avatarOf = (id) => [...String(id)].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 16
