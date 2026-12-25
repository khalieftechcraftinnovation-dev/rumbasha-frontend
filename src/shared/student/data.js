// Data area siswa. Materi, soal, quiz, dan video memakai koleksi yang sama dengan panel admin,
// jadi perubahan admin langsung terlihat oleh siswa.
import '@/shared/admin/data'

import { WA_URL } from '@/content/common'
import { CURRICULUM } from '@/shared/curriculum'
import raw from '@/shared/data/student.json'
import * as db from '@/shared/store'

const { static: STATIC, ...collections } = raw
// Progres, riwayat, hasil, dan notifikasi contoh tidak dipakai: hasil quiz dan notifikasi datang dari
// backend, dan id contoh bisa bertabrakan dengan id data asli.
db.seed({
  ...collections,
  sAttempts: {},
  sProgress: {},
  sHistory: [],
  sResults: [],
  sNotifications: []
})

export { STATIC }

export const FREE_DAILY = 2
export const EXTRA_COST = 10
export const DAILY_COUNT = 5
export const DAILY_MINUTES = 10

export const PERIODS = [
  { key: 'bulanan', label: 'Bulanan', months: 1, discount: 0 },
  { key: 'semester', label: 'Semester', months: 6, discount: 0.1 },
  { key: 'tahunan', label: 'Tahunan −20%', months: 12, discount: 0.2 }
]

export const TUTOR_URL = `${WA_URL}?text=Halo%20kak%20tutor%2C%20saya%20mau%20tanya%20soal`
export const ADMIN_URL = `${WA_URL}?text=Halo%20admin%20Rumbasha`

/* ---------- Format ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
/** "2026-11-15" -> "15 Nov" */
export const dayLabel = (iso, year = false) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]}${year ? ` ${y}` : ''}`
}
export const num = (n) => Number(n).toLocaleString('id-ID')
export const decimal = (n) => num(Math.round(n * 10) / 10)
export const rupiah = (n) => `Rp${num(n)}`
export const rupiahShort = (n) =>
  n >= 1e6
    ? `Rp${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })}jt`
    : n >= 1e3
      ? `Rp${Math.round(n / 1e3)}rb`
      : rupiah(n)
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
export const average = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0)
export const scoreTone = (score) =>
  score >= 75 ? 'success' : score >= 50 ? 'warning' : 'destructive'
export const firstName = (user) => user.name.split(' ')[0]

/* ---------- Materi ---------- */

const BIDANG = Object.entries(CURRICULUM).flatMap(([mapel, bidangs]) =>
  bidangs.flatMap((b) => b.bab.map((bab) => ({ mapel, bidang: b.name, bab: bab.name })))
)
const orderOf = (name) => {
  const i = STATIC.babOrder.indexOf(name)
  return i < 0 ? STATIC.babOrder.length : i
}
const subOrder = new Map(
  Object.values(CURRICULUM).flatMap((bidangs) =>
    bidangs.flatMap((b) =>
      b.bab.flatMap((bab) => bab.pdfs.map(([title], i) => [`${bab.name}|${title}`, i]))
    )
  )
)

/** Materi yang dipublish, urut kurikulum, dilengkapi status baca siswa. */
export function useMaterials() {
  const materials = db.useDb('materials')
  const progress = db.useDb('sProgress')
  return materials
    .filter((m) => m.status === 'Publish')
    .map((m) => {
      const p = progress[m.id]
      return {
        ...m,
        page: p?.page ?? 1,
        state: p?.status ?? 'belum',
        downloaded: Boolean(p?.downloaded),
        openedAt: p?.openedAt ?? null,
        author: m.detail?.author,
        summary: m.detail?.summary
      }
    })
    .sort(
      (a, b) =>
        orderOf(a.bab) - orderOf(b.bab) ||
        (subOrder.get(`${a.bab}|${a.title}`) ?? 99) - (subOrder.get(`${b.bab}|${b.title}`) ?? 99) ||
        a.id - b.id
    )
}

/** Kelompok bab dari daftar materi. */
export function babGroups(materials) {
  const map = new Map()
  materials.forEach((m) => {
    if (!map.has(m.bab)) map.set(m.bab, { bab: m.bab, mapel: m.mapel, bidang: m.bidang, list: [] })
    map.get(m.bab).list.push(m)
  })
  return [...map.values()].map((g) => {
    const opened = g.list.filter((m) => m.state !== 'belum').length
    return { ...g, opened, percent: (opened / g.list.length) * 100 }
  })
}

export const bidangOf = (bab) => BIDANG.find((b) => b.bab === bab)?.bidang

/** Modul yang terakhir dibuka, terbaru dulu. */
export function recentModules(materials, history) {
  const seen = new Set()
  return history
    .filter((h) => h.type === 'module')
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .filter((h) => !seen.has(h.refId) && seen.add(h.refId))
    .map((h) => materials.find((m) => m.id === h.refId))
    .filter(Boolean)
}

/* ---------- Statistik ---------- */

export const resultsOf = (results, ...types) =>
  results
    .filter((r) => types.includes(r.type))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)

export const isQuiz = (h) => h.type !== 'module'
export const monthKey = () => today().slice(0, 7)

export function useStats() {
  const results = db.useDb('sResults')
  const history = db.useDb('sHistory')
  const boards = db.useDb('sBoards')
  const month = monthKey()
  return {
    results,
    history,
    boards,
    quizThisMonth: history.filter((h) => isQuiz(h) && h.date.startsWith(month)).length,
    me: boards.daily.me,
    delta: STATIC.rank.daily.delta
  }
}

/** Jumlah Daily Quiz yang sudah dikerjakan hari ini. */
export const dailyUsed = (history) =>
  history.filter((h) => h.type === 'daily' && h.date === today()).length

export const daysUntil = (iso) =>
  Math.max(0, Math.ceil((new Date(`${iso}T00:00:00`) - new Date().setHours(0, 0, 0, 0)) / 864e5))
