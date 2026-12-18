// Aturan pemeriksaan baris hasil import user (kunci baris dan pemetaan error ada di shared/admin/importRows).

const USERNAME = /^[a-z0-9._]{3,30}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Aturan yang sama dengan form user; hasilnya daftar pesan (kosong = baris siap disimpan). */
export function validateRow(row, roles) {
  const errors = []
  if (!row.name?.trim()) errors.push('Nama wajib diisi')
  if (!USERNAME.test(row.username ?? '')) errors.push('Format username belum sesuai')
  if (!roles.includes(row.role)) errors.push('Role tidak diizinkan')
  if (row.email && !EMAIL.test(row.email)) errors.push('Email belum valid')
  if (row.password && (row.password.length < 8 || row.password.length > 72))
    errors.push('Kata sandi 8–72 karakter')
  if (!row.join_date) errors.push('Tanggal bergabung wajib diisi')
  if (row.end_date && row.join_date && row.end_date < row.join_date)
    errors.push('Tanggal berakhir sebelum tanggal bergabung')
  if (row.role !== 'super_admin' && !row.branch_id) errors.push('Cabang wajib diisi')
  if (row.role === 'student' && !row.grade_id) errors.push('Kelas wajib diisi')
  return errors
}

/** Username ganda di dalam file: { key -> pesan }. */
export function duplicateUsernames(rows) {
  const seen = new Map()
  rows.forEach((r) => seen.set(r.username, [...(seen.get(r.username) ?? []), r._key]))
  const out = {}
  seen.forEach((keys, username) => {
    if (username && keys.length > 1) keys.forEach((k) => (out[k] = 'Username dobel di file'))
  })
  return out
}
