// Pembantu Laporan Quiz yang tersambung ke backend (/quiz-reports dan /daily-quiz-reports).
// Uji Kom & Tryout dilaporkan per event; Daily Quiz dilaporkan per siswa (tidak ada event).

/** Nilai ?tipe= di URL -> tipe pada API overview. */
export const TABS = [
  { key: 'daily', api: 'daily_quiz', label: 'Daily Quiz', to: '/admin/report-quiz?tipe=daily' },
  { key: 'ujikom', api: 'uji_kom', label: 'Uji Kom', to: '/admin/report-quiz' },
  { key: 'tryout', api: 'tryout', label: 'Tryout', to: '/admin/report-quiz?tipe=tryout' }
]

export const tabOf = (tipe) => TABS.find((t) => t.key === tipe) ?? TABS[1]

/** Jenjang/kelas dari backend bisa berupa objek {id, name} atau teks biasa. */
export const nm = (v) => v?.name ?? v ?? ''

export const num = (v, digits = 1) =>
  v === null || v === undefined || v === ''
    ? '—'
    : Number(v).toLocaleString('id-ID', { maximumFractionDigits: digits })

/** Detik -> m:ss (atau j:mm:ss). */
export const duration = (seconds) => {
  if (seconds === null || seconds === undefined) return '—'
  const s = Math.round(Number(seconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`
}

/** Foto bawaan yang stabil per siswa (backend tidak mengirim foto di laporan). */
export const avatarOf = (id) => [...String(id ?? '')].reduce((a, c) => a + c.charCodeAt(0), 0)

/** Parameter rentang tanggal dari URL (?dari=&sampai=, format YYYY-MM-DD). */
export const rangeParams = (q) => ({
  date_from: q.get('dari') || undefined,
  date_to: q.get('sampai') || undefined
})

export const REPORT_PER_PAGE = 10
const EXPORT_PER_PAGE = 100
const EXPORT_MAX_PAGES = 50

/** Ambil semua halaman (untuk export). load(page, perPage) -> { rows, total }; total boleh kosong. */
export async function fetchAllRows(load) {
  const rows = []
  for (let page = 1; page <= EXPORT_MAX_PAGES; page += 1) {
    const res = await load(page, EXPORT_PER_PAGE)
    rows.push(...res.rows)
    if (res.rows.length < EXPORT_PER_PAGE || rows.length >= (res.total ?? Infinity)) break
  }
  return rows
}
