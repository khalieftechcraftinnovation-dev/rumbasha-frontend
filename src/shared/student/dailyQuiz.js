// Daily Quiz siswa dari backend. Soal & hasil backend diubah ke bentuk yang sudah dipakai layar
// pengerjaan, hasil, dan pembahasan (sAttempts / sResults), jadi layar-layar itu dipakai ulang.
// Nilai benar/salah dihitung di sini (FE), lalu dikirim ke backend lewat submit.
import { dailyQuizService } from '@/services'
import * as db from '@/shared/store'
import { storagePath } from '@/utils/url'

import { currentUserId } from './attempts'

/* ---------- Pembantu umum ---------- */

/** Id lokal berupa angka; id backend berupa UUID. */
export const isRemoteId = (id) => !/^\d+$/.test(String(id))

export const LEVELS = [
  { name: 'Mudah', value: 'easy', stars: 1, hint: 'soal dasar' },
  { name: 'Sedang', value: 'medium', stars: 2, hint: 'campuran' },
  { name: 'Sulit', value: 'hard', stars: 3, hint: 'soal cerita' }
]
export const TOTALS = [5, 10, 15]

const imageOf = (x) => storagePath(x?.image_url ?? x?.image?.url)
const list = (v) => (v === undefined || v === null || v === '' ? [] : [].concat(v))
const nameOf = (x) => (x && typeof x === 'object' ? x.name : x)

/** Tanggal (YYYY-MM-DD) menurut WIB, sama seperti hitungan jatah harian di backend. */
export const wibDate = (value = new Date()) =>
  new Date(value).toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' })

/** Judul dari data materi backend: topik/subbab/bab terdalam + level. */
export function quizTitle(q) {
  const place = q.placement ?? q
  const topic =
    nameOf(place.topic) ??
    nameOf(place.subchapter) ??
    nameOf(place.chapter) ??
    nameOf(place.subject_field) ??
    nameOf(place.subject) ??
    q.title
  const level = q.difficulty_label ?? LEVELS.find((l) => l.value === q.difficulty)?.name
  return [topic || 'Daily Quiz', level].filter(Boolean).join(' · ')
}

/* ---------- Soal backend -> soal pengerjaan ---------- */

const imageBlockOf = (q) => {
  const src = imageOf(q)
  return src ? { kind: 'image', src, size: 'sedang', position: 'atas' } : null
}
const tableBlockOf = (q) =>
  q.table?.headers?.length || q.table?.rows?.length
    ? {
        kind: 'table',
        header: Boolean(q.table.headers?.length),
        rows: q.table.headers?.length ? [q.table.headers, ...q.table.rows] : q.table.rows,
        position: 'bawah'
      }
    : null

function mediaOf(q) {
  const blocks = [imageBlockOf(q), tableBlockOf(q)].filter(Boolean)
  return blocks.length ? { blocks } : undefined
}

// Urutan baku bagian soal bila backend tidak mengirim display_order
const DEFAULT_ORDER = ['question', 'formula', 'image', 'table']

/**
 * Bagian soal sesuai display_order dari backend: [{ kind: 'text', text } | blok gambar | blok tabel].
 * Bagian terisi yang tidak disebut di display_order tetap tampil, di belakang menurut urutan baku.
 */
function partsOf(q) {
  const text = q.question ?? q.prompt ?? ''
  const built = {
    question: text ? { kind: 'text', text } : null,
    formula: q.formula ? { kind: 'text', text: '$' + q.formula + '$' } : null,
    image: imageBlockOf(q),
    table: tableBlockOf(q)
  }
  const saved = Array.isArray(q.display_order) ? q.display_order : []
  return [...new Set([...saved, ...DEFAULT_ORDER])]
    .filter((key) => built[key])
    .map((key) => ({ ...built[key], part: key }))
}

const promptOf = (q) => {
  const text = q.question ?? q.prompt ?? ''
  return q.formula ? `${text} $${q.formula}$` : text
}

/** type: pg (1 jawaban), pgk (beberapa), tf (benar/salah per pernyataan), isian. */
export function toAttemptQuestion(q) {
  const a = q.answer ?? {}
  const options = (a.options ?? []).map((o) => ({
    key: o.key,
    text: o.content ?? '',
    src: imageOf(o)
  }))
  const indexOf = (key) => options.findIndex((o) => o.key === key)
  const base = {
    ref: q.id,
    prompt: promptOf(q),
    media: mediaOf(q),
    parts: partsOf(q),
    options,
    explanation: q.explanation
  }
  if (q.type === 'multiple_choice')
    return { ...base, type: 'pgk', answer: list(a.correct_keys).map(indexOf).join(',') }
  if (q.type === 'true_false') {
    const flags = Object.fromEntries(list(a.correct_keys).map((c) => [c.key, c.correct]))
    return { ...base, type: 'tf', answer: options.map((o) => (flags[o.key] ? '1' : '0')).join(',') }
  }
  if (q.type === 'free_text')
    return {
      ...base,
      type: 'isian',
      answer: list(a.accepted_answers).join('|'),
      accepted: list(a.accepted_answers),
      inputType: a.input_type ?? 'number',
      tolerance: Number(a.tolerance) || 0,
      caseSensitive: Boolean(a.case_sensitive)
    }
  return { ...base, type: 'pg', answer: String(indexOf(a.correct_key)) }
}

/* ---------- Menilai jawaban (FE) ---------- */

const toNumber = (v) => {
  const text = String(v ?? '')
    .trim()
    .replace(',', '.')
  const frac = text.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/)
  const n = frac ? Number(frac[1]) / Number(frac[2]) : Number(text)
  return Number.isFinite(n) && text !== '' ? n : null
}

const sortedKeys = (v) =>
  String(v ?? '')
    .split(',')
    .filter(Boolean)
    .sort()
    .join(',')

/** Jawaban siswa (`given`, bentuk sesi lokal) benar atau tidak. */
export function isRight(q, given) {
  if (given === undefined || given === null || given === '') return false
  if (q.type === 'isian') {
    const text = String(given).trim()
    if (!text) return false
    if (q.inputType === 'text') {
      const norm = (s) => (q.caseSensitive ? String(s) : String(s).toLowerCase())
      return q.accepted.some((k) => k && norm(text).includes(norm(k)))
    }
    const mine = toNumber(text)
    return (
      mine !== null &&
      q.accepted.some((k) => {
        const key = toNumber(k)
        return key !== null && Math.abs(key - mine) <= q.tolerance + 1e-9
      })
    )
  }
  if (q.type === 'pgk') return sortedKeys(q.answer) === sortedKeys(given)
  if (q.type === 'tf') {
    const mine = String(given).split(',')
    const key = String(q.answer).split(',')
    return key.every((k, i) => mine[i] === k)
  }
  return String(q.answer) === String(given)
}

export const isAnsweredTf = (q, given) =>
  String(given ?? '')
    .split(',')
    .some((v) => v !== '')

/** Nilai `answer` untuk body submit. */
// CATATAN: Postman hanya mencontohkan pilihan tunggal ("A"). Bentuk untuk tipe lain
// (daftar key untuk PG kompleks, [{key, correct}] untuk benar/salah, teks untuk isian)
// mengikuti bentuk saat soal dibuat, dan belum terbukti di server.
export function submitAnswerOf(q, given) {
  const keyAt = (i) => q.options[Number(i)]?.key
  if (q.type === 'pgk')
    return String(given).split(',').filter(Boolean).map(keyAt).filter(Boolean).sort()
  if (q.type === 'tf')
    return q.options.flatMap((o, i) => {
      const v = String(given).split(',')[i]
      return v ? [{ key: o.key, correct: v === '1' }] : []
    })
  if (q.type === 'isian') return String(given).trim()
  return keyAt(given)
}

/* ---------- Memulai, memulihkan, mengumpulkan ---------- */

const setAttempt = (id, attempt) => db.set('sAttempts', (all) => ({ ...all, [id]: attempt }))
const dropAttempt = (id) =>
  db.set('sAttempts', (all) =>
    Object.fromEntries(Object.entries(all).filter(([key]) => key !== String(id)))
  )

/**
 * Simpan hasil `open` sebagai percobaan lokal. Bila sudah dikumpulkan, kembalikan { submitted }.
 * meta (quiz ujian): { title, type, back, exam, startedAt, deadlineAt, minutes }.
 */
export function keepOpened(id, data, meta = {}) {
  if (data.state === 'submitted') return { id, submitted: true }
  setAttempt(id, {
    id,
    userId: currentUserId(),
    type: meta.type ?? 'daily',
    remote: true,
    exam: Boolean(meta.exam),
    startedAt: meta.startedAt ?? Date.now(),
    minutes: meta.minutes ?? 0,
    // Hanya quiz ujian yang punya batas waktu; Daily Quiz tidak memakai timer
    deadlineAt: meta.deadlineAt,
    answers: {},
    doubts: [],
    timing: {},
    title: meta.title ?? quizTitle(data),
    back: meta.back ?? '/student/daily-quiz',
    usage: data.usage,
    questions: (data.questions ?? []).map(toAttemptQuestion)
  })
  return { id, usage: data.usage }
}

/** Buat soal lalu buka (memakai jatah gratis atau memotong coin). Error dilempar apa adanya. */
export async function startDailyQuiz({ placement, difficulty, total, title }) {
  const made = await dailyQuizService.generate({
    placement,
    difficulty,
    total_questions: total
  })
  const opened = await dailyQuizService.open(made.id)
  return keepOpened(made.id, opened, { title })
}

/** Layar soal dibuka tanpa percobaan lokal (data browser hilang): buka ulang, tidak dihitung lagi. */
export async function restoreDailyQuiz(id) {
  return keepOpened(id, await dailyQuizService.open(id))
}

/** Catat waktu per soal: dipanggil saat pindah soal, menjawab, dan sebelum mengumpulkan. */
export function recordTiming(id, index, { spentMs = 0, answered = false } = {}) {
  db.set('sAttempts', (all) => {
    const attempt = all[id]
    if (!attempt) return all
    const old = attempt.timing?.[index] ?? { spent: 0 }
    const next = {
      spent: old.spent + spentMs,
      at: answered ? new Date().toISOString() : old.at
    }
    return { ...all, [id]: { ...attempt, timing: { ...attempt.timing, [index]: next } } }
  })
}

/**
 * Kumpulkan jawaban lewat `send({ answers })`. Soal yang tidak dijawab tidak dikirim
 * (dianggap salah oleh backend).
 */
export async function submitRemote(id, send) {
  const attempt = db.get('sAttempts')[id]
  if (!attempt) return id
  const answers = attempt.questions.flatMap((q, i) => {
    const given = attempt.answers[i]
    const empty =
      given === undefined ||
      given === '' ||
      (q.type === 'tf' && !isAnsweredTf(q, given)) ||
      (q.type === 'isian' && !String(given).trim())
    if (empty) return []
    const t = attempt.timing?.[i]
    return [
      {
        question_id: q.ref,
        answer: submitAnswerOf(q, given),
        is_correct: isRight(q, given),
        answered_at: t?.at ?? new Date().toISOString(),
        time_spent_seconds: Math.round((t?.spent ?? 0) / 1000)
      }
    ]
  })
  try {
    await send({ answers })
  } catch (e) {
    // 409: sudah pernah dikumpulkan (misalnya dari tab lain). Hasilnya tetap bisa dibuka.
    if (e?.status !== 409) throw e
  }
  dropAttempt(id)
  return id
}

export const submitDailyQuiz = (id) => submitRemote(id, (body) => dailyQuizService.submit(id, body))

/* ---------- Hasil backend -> hasil tampilan ---------- */

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`

function reviewQuestion(q) {
  const a = q.answer ?? {}
  const mine = q.student_answer
  const empty = list(mine).length === 0 || mine === ''
  const status = q.is_correct ? 'benar' : empty ? 'kosong' : 'salah'
  const base = {
    status,
    prompt: promptOf(q),
    media: mediaOf(q),
    parts: partsOf(q),
    note: 'Ditulis tutor Rumbasha',
    steps: String(q.explanation || 'Pembahasan belum ditulis.')
      .split('\n')
      .filter(Boolean)
  }
  const options = a.options ?? []
  if (q.type === 'free_text')
    return {
      ...base,
      type: 'isian',
      key: list(a.accepted_answers)[0] ?? '',
      given: empty ? '' : String(mine).trim()
    }
  if (q.type === 'true_false') {
    const key = Object.fromEntries(list(a.correct_keys).map((c) => [c.key, c.correct]))
    const given = Object.fromEntries(
      list(mine)
        .filter((c) => c && typeof c === 'object')
        .map((c) => [c.key, c.correct])
    )
    return {
      ...base,
      type: 'tf',
      statements: options.map((o) => ({
        text: o.content ?? '',
        src: imageOf(o),
        key: Boolean(key[o.key]),
        mine: o.key in given ? Boolean(given[o.key]) : null
      }))
    }
  }
  const keys = list(a.correct_key ?? a.correct_keys)
  const picked = list(mine)
  return {
    ...base,
    type: 'pg',
    options: options.map((o) => ({
      text: o.content ?? '',
      src: imageOf(o),
      mine: picked.includes(o.key),
      key: keys.includes(o.key)
    }))
  }
}

/** Respons review/submit -> bentuk hasil yang dipakai halaman hasil & pembahasan. */
export function toResult(id, data, stats, meta = {}) {
  const r = data.result ?? {}
  const questions = (data.questions ?? []).map(reviewQuestion)
  const count = (s) => questions.filter((q) => q.status === s).length
  const score = Math.round(Number(r.score) || 0)
  const good = score >= 70
  const rank = stats?.rank?.rank ? `#${stats.rank.rank}/${stats.rank.total}` : '–'
  const type = meta.type ?? 'daily'
  const title = meta.title ?? quizTitle(data)
  return {
    id,
    type,
    title,
    date: wibDate(r.submitted_at ?? undefined),
    score,
    mascot: good ? 'juara' : 'sedih',
    headline: good ? 'Mantap!' : 'Belum pas, tapi sudah selesai.',
    message: good
      ? `Poin +${r.points ?? 0} sudah masuk peringkat.`
      : type === 'daily'
        ? 'Baca pembahasannya, lalu coba lagi Daily Quiz level Mudah.'
        : 'Baca pembahasannya untuk melihat bagian yang belum pas.',
    stats: {
      benar: r.correct_count ?? count('benar'),
      salah: count('salah'),
      kosong: count('kosong'),
      poin: r.points ?? 0,
      rank,
      waktu: mmss(r.duration_seconds ?? 0)
    },
    repeat: [],
    board: '/student/leaderboard',
    questions
  }
}

export async function loadDailyResult(id) {
  const [review, stats] = await Promise.all([
    dailyQuizService.review(id),
    dailyQuizService.stats().catch(() => null)
  ])
  return toResult(id, review, stats)
}

/** Baris riwayat backend -> bentuk yang dipakai ResultRow. */
export function toHistoryRow(row) {
  return {
    id: row.id,
    type: 'daily',
    mapel: nameOf(row.subject),
    title: quizTitle(row),
    date: wibDate(row.submitted_at),
    score: Math.round(Number(row.score) || 0),
    stats: { poin: row.points ?? 0 }
  }
}
