// Uji Kom & Tryout siswa dari backend. Memakai ulang adapter Daily Quiz: soal backend diubah ke
// bentuk layar pengerjaan, hasil ke bentuk halaman hasil & pembahasan.
// Id percobaan/hasil diberi awalan "exam-" supaya tidak tertukar dengan id Daily Quiz (sama-sama UUID).
import { quizService, studentQuizService } from '@/services'

import { keepOpened, submitRemote, toResult, wibDate } from './dailyQuiz'

export const EXAM_PREFIX = 'exam-'
export const isExamId = (id) => String(id).startsWith(EXAM_PREFIX)
export const examKey = (quizId) => `${EXAM_PREFIX}${quizId}`
export const examUuid = (id) => String(id).slice(EXAM_PREFIX.length)

/** Tipe API -> tipe yang dipakai tampilan siswa. */
export const EXAM_KIND = { uji_kom: 'ujikom', tryout: 'tryout' }
export const EXAM_LABEL = { ujikom: 'Uji Kom', tryout: 'Tryout' }

const finite = (n) => (Number.isFinite(n) ? n : undefined)

/**
 * Buka quiz (timer backend mulai saat pertama dibuka). `code` wajib saat pertama kali;
 * membuka ulang (misalnya setelah refresh) boleh tanpa kode.
 */
export async function openExam(quizId, code, hint = {}) {
  const data = await quizService.open(quizId, code ? { access_code: code } : undefined)
  // Info quiz bisa langsung di data atau di dalam data.quiz
  const info = data.quiz ?? data
  const startedAt = finite(Date.parse(data.started_at))
  const minutes = Number(info.duration_minutes) || hint.minutes || 0
  return keepOpened(examKey(quizId), data, {
    exam: true,
    back: '/student/exams',
    title: info.name ?? hint.name ?? 'Uji Kom',
    type: EXAM_KIND[info.type ?? hint.type] ?? 'ujikom',
    startedAt,
    minutes,
    deadlineAt:
      finite(Date.parse(data.deadline_at)) ??
      (startedAt && minutes ? startedAt + minutes * 60000 : undefined)
  })
}

/** Layar soal dibuka tanpa percobaan lokal (data browser hilang): buka ulang tanpa kode. */
export const restoreExam = (id) => openExam(examUuid(id))

/**
 * Kumpulkan jawaban. 409 berarti sudah dikumpulkan ATAU lewat batas waktu (tambah toleransi
 * 2 menit); keduanya dibedakan lewat review: bila review belum ada, jawaban tidak diterima.
 */
export const submitExam = (id) =>
  submitRemote(id, async (body) => {
    const uuid = examUuid(id)
    try {
      await quizService.submit(uuid, body)
    } catch (e) {
      if (e?.status !== 409) throw e
      try {
        await quizService.review(uuid)
      } catch {
        throw new Error('Waktu pengerjaan sudah lewat, jawabanmu tidak diterima.')
      }
    }
  })

/** Hasil + pembahasan satu quiz ujian, lengkap dengan peringkat dari riwayat siswa. */
export async function loadExamResult(id) {
  const uuid = examUuid(id)
  const [review, history] = await Promise.all([
    quizService.review(uuid),
    studentQuizService.history({ per_page: 50 }).catch(() => null)
  ])
  const row = history?.data?.find((r) => (r.quiz_id ?? r.id) === uuid)
  const quiz = review.quiz ?? {}
  const type = EXAM_KIND[quiz.type ?? row?.type] ?? 'ujikom'
  return {
    ...toResult(id, review, row ? { rank: row.rank } : null, {
      type,
      title: quiz.name ?? row?.name ?? 'Uji Kom'
    }),
    // Papan peringkat quiz ini
    board: `/student/leaderboard?papan=${type}&quiz=${uuid}`
  }
}

/** Baris riwayat "Sudah dikerjakan" (GET /student/quizzes/history). */
export function toExamRow(row) {
  const rank = row.rank?.rank ? `#${row.rank.rank}/${row.rank.total}` : null
  return {
    id: examKey(row.quiz_id ?? row.id),
    type: EXAM_KIND[row.type] ?? 'ujikom',
    mapel: row.subject?.name ?? row.placement?.subject?.name,
    title: row.name,
    date: wibDate(row.start_at ?? row.submitted_at),
    score: Math.round(Number(row.score) || 0),
    points: Number(row.points) || 0,
    note: [`Nilai ${Math.round(Number(row.score) || 0)}`, rank && `Peringkat ${rank}`]
      .filter(Boolean)
      .join(' · ')
  }
}
