// Jenis data yang dikelola admin. key = nilai ?tipe= di URL, type = nilai `type` di backend.
// Cabang punya endpoint sendiri (/branches), jadi type-nya kosong.
export const KINDS = {
  mapel: { type: 'subject', label: 'Mapel' },
  bidang: { type: 'subject_field', label: 'Bidang materi' },
  bab: { type: 'chapter', label: 'Bab' },
  subbab: { type: 'subchapter', label: 'Subbab' },
  topik: { type: 'topic', label: 'Topik' },
  kelas: { type: 'grade', label: 'Kelas' },
  sekolah: { type: 'school', label: 'Sekolah' },
  cabang: { type: null, label: 'Cabang' }
}

export const BRANCH = 'cabang'

/** Kunci angka tab dari GET /master-data/counts. */
export const countKey = (kind) => (kind === 'semua' ? 'all' : (KINDS[kind]?.type ?? 'branch'))

/**
 * Induk yang harus dipilih (berurutan) sebelum data baru bisa dibuat.
 * Hanya pilihan terakhir yang dikirim sebagai parent_id; sisanya penyaring untuk menemukannya.
 */
export const PARENT_CHAIN = {
  bidang: ['subject'],
  bab: ['subject', 'subject_field'],
  subbab: ['subject', 'subject_field', 'chapter'],
  topik: ['subject', 'subject_field', 'chapter', 'subchapter'],
  kelas: ['education_level']
}

export const PARENT_LABEL = {
  subject: 'Mapel',
  subject_field: 'Bidang materi',
  chapter: 'Bab',
  subchapter: 'Subbab',
  education_level: 'Jenjang'
}

/** Tab yang isinya tidak bergantung pada mapel, jadi filter mapel disembunyikan. */
export const NO_SUBJECT_FILTER = ['mapel', 'kelas', 'sekolah', 'cabang']

const nameOf = (v) => (typeof v === 'string' ? v : (v?.name ?? ''))

/** Nama induk dari baris backend (objek atau teks). */
export const parentName = (row) => nameOf(row.parent)

/** Ringkasan kolom "Isi": hanya hitungan yang lebih dari nol. */
export const usageText = (usage) => {
  const parts = [
    [usage?.children, 'anak'],
    [usage?.questions, 'soal'],
    [usage?.modules, 'modul'],
    [usage?.quizzes, 'quiz'],
    [usage?.images, 'gambar'],
    [usage?.users, 'akun']
  ]
    .filter(([n]) => n > 0)
    .map(([n, label]) => `${n} ${label}`)
  return parts.join(' · ') || '—'
}

/** Cabang dari /branches disamakan bentuknya dengan baris /master-data. */
export const branchRow = (b) => ({
  id: b.id,
  name: b.name,
  code: null,
  type: 'branch',
  type_label: 'Cabang',
  parent: null,
  status: b.status,
  is_system: false,
  can_delete: b.can_delete,
  usage: { users: b.users },
  sort_order: null,
  isBranch: true
})
