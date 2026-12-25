export { FEATURES } from '../plans/constants'

export const SUBSCRIPTION_FILTER = [
  { value: 'active', label: 'Punya paket aktif' },
  { value: 'expiring', label: 'Berakhir ≤ 7 hari' },
  { value: 'none', label: 'Tanpa paket aktif' }
]

export const PERIOD_OPTIONS = [
  { value: 'monthly', label: 'Bulanan (1 bulan)' },
  { value: 'semester', label: 'Semester (6 bulan)' },
  { value: 'yearly', label: 'Tahunan (12 bulan)' }
]

export const PER_PAGE = 10

/** Pilihan akses khusus per fitur: tidak diubah (field tidak dikirim), ikut paket (null), buka, tutup. */
export const OVERRIDE_OPTIONS = [
  { value: 'keep', label: 'Tidak diubah' },
  { value: 'follow', label: 'Ikut paket' },
  { value: 'open', label: 'Buka' },
  { value: 'close', label: 'Tutup' }
]
export const OVERRIDE_VALUE = { follow: null, open: true, close: false }

/** UUID baru tiap klik simpan; request yang sama terkirim dua kali ditolak backend (409). */
export const requestId = () => crypto.randomUUID()

/**
 * Error backend -> { fields: [{ name, errors }], lines: [pesan] }.
 * `student_ids[i]` menunjuk siswa ke-i, jadi pesannya diberi nama siswa.
 */
export function splitErrors(errors = [], fieldNames, targets) {
  const fields = []
  const lines = []
  errors.forEach((e) => {
    const field = String(e.field ?? '')
    const index = /^student_ids\[(\d+)\]$/.exec(field)?.[1]
    if (index !== undefined) lines.push(`${targets[Number(index)]?.name ?? 'Siswa'}: ${e.message}`)
    else if (fieldNames.includes(field)) fields.push({ name: field, errors: [e.message] })
    else lines.push(e.message)
  })
  return { fields, lines }
}

export const studentLabel = (targets) =>
  targets.length === 1 ? targets[0].name : `${targets.length} siswa dipilih`
