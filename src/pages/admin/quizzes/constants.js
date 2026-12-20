// Konstanta dan pembantu Quiz admin (Uji Kom & Tryout) yang tersambung ke backend.
// Daily Quiz diatur di menu Leaderboard dan RUMATH di menu sendiri; keduanya bukan bagian /quizzes.
import dayjs from 'dayjs'

export const KIND_LABEL = { uji_kom: 'Uji Kom', tryout: 'Tryout' }

export const KIND_OPTIONS = Object.entries(KIND_LABEL).map(([value, label]) => ({ value, label }))

/** Durasi bawaan (menit) saat tipe dipilih. */
export const DURATION = { uji_kom: 60, tryout: 120 }

/** Poin leaderboard per soal benar; sama dengan bawaan backend bila tidak diisi. */
export const DEFAULT_POINTS = { easy: 10, medium: 15, hard: 20 }

export const MAX_QUESTIONS = 200

export const SCHEDULE_LABEL = {
  upcoming: 'Akan datang',
  ongoing: 'Berlangsung',
  finished: 'Selesai'
}

export const SCHEDULE_OPTIONS = Object.entries(SCHEDULE_LABEL).map(([value, label]) => ({
  value,
  label
}))

export const PUBLISH_OPTIONS = [
  { value: 'draft', label: 'Draf' },
  { value: 'published', label: 'Publish' }
]

// Backend memakai WIB: kirim "YYYY-MM-DDTHH:mm" (dianggap WIB) dan baca ulang dari 16 karakter
// pertama respons ("2026-12-01T08:00:00+07:00"), supaya jam di form tidak bergeser oleh zona browser.
export const toWib = (d) => (d ? d.format('YYYY-MM-DDTHH:mm') : undefined)
export const fromWib = (iso) => (iso ? dayjs(String(iso).slice(0, 16)) : null)

/** Soal dari backend (daftar bank soal atau detail quiz) -> bentuk ringkas untuk builder. */
export const toPicked = (q) => ({
  id: q.id,
  code: q.code,
  text: q.question ?? q.text ?? '',
  difficulty: q.difficulty,
  chapter: q.placement?.chapter?.name,
  used: Array.isArray(q.quizzes) ? q.quizzes.length : undefined
})
