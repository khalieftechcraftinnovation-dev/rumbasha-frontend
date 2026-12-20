// Modul pembelajaran (PDF) siswa dari backend. Bentuk lokal tetap mengikuti kartu & baris PDF
// lama (title, mapel, bidang, bab, kelas, pages, state), ditambah `locked` untuk modul di luar paket.
import { studentModuleService } from '@/services'

export const NO_BAB = 'Tanpa bab'
const PER_PAGE = 100
const MAX_PAGES = 10 // batas pengaman: 1.000 modul

/** "Kelas 5" / "5" -> "5" */
const gradeOf = (g) => String(g?.name ?? '').replace(/^kelas\s*/i, '')

const dateOf = (value) => (value ? String(value).slice(0, 10) : null)

/** Satu modul backend -> bentuk yang dipakai halaman Modul. */
export function toModule(m) {
  const p = m.placement ?? {}
  const opened = m.opened ?? null
  return {
    id: m.id,
    title: m.name ?? '',
    description: m.description ?? '',
    mapel: p.subject?.name ?? 'Lainnya',
    bidang: p.subject_field?.name ?? '',
    bab: p.chapter?.name ?? NO_BAB,
    kelas: gradeOf(p.grade),
    jenjang: p.education_level?.name ?? '',
    pages: m.file?.page_count ?? 0,
    sizeBytes: m.file?.size_bytes ?? 0,
    locked: Boolean(m.locked),
    plans: (m.plans ?? []).map((x) => x.name),
    state: opened ? 'dibuka' : 'belum',
    openedAt: opened?.last_opened_at ?? null,
    openCount: opened?.open_count ?? 0
  }
}

/** Ambil semua halaman daftar modul. Mengembalikan { access, modules }. */
export async function loadModules() {
  let access = null
  const list = []
  for (let page = 1; page <= MAX_PAGES; page++) {
    const { data, meta } = await studentModuleService.list({ page, per_page: PER_PAGE })
    access ??= data?.access ?? null
    const rows = data?.modules ?? []
    list.push(...rows)
    const total = meta?.total ?? list.length
    if (rows.length < PER_PAGE || list.length >= total) break
  }
  return { access, modules: list.map(toModule) }
}

/** Terakhir dibuka, terbaru dulu. */
export const recentOpened = (modules) =>
  modules
    .filter((m) => m.openedAt)
    .sort((a, b) => String(b.openedAt).localeCompare(String(a.openedAt)))

export const openedDay = (m) => dateOf(m.openedAt)

/** Simpan blob sebagai berkas lewat tautan sementara. */
function saveBlob(blob, name) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

/** Unduh PDF modul ke perangkat. */
export async function downloadModule(m) {
  const blob = await studentModuleService.file(m.id)
  saveBlob(blob, `${m.title || 'modul'}.pdf`)
}
