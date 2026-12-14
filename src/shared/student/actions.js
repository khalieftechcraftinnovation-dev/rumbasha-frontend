// Aksi siswa. Di situs asli ini server action; di sini disimpan lewat store lokal.
import { isCorrect } from '@/shared/components/Question'
import * as db from '@/shared/store'

import {
  DAILY_COUNT,
  DAILY_MINUTES,
  dailyUsed,
  EXTRA_COST,
  FREE_DAILY,
  PERIODS,
  STATIC,
  today
} from './data'
import { pageOfTopic } from './pdf'
import { makeRumathQuestions, RUMATH_COST, rumathAnswer, rumathLayout, rumathSteps } from './rumath'

const shuffle = (list) => [...list].sort(() => Math.random() - 0.5)
const patchUser = (patch) => db.set('sUser', (u) => ({ ...u, ...patch }))
export const updateUser = patchUser

function addHistory(entry) {
  db.set('sHistory', (list) => [
    { id: Math.max(0, ...list.map((h) => h.id)) + 1, date: today(), points: 0, ...entry },
    ...list
  ])
}

/* ---------- Modul ---------- */

export function openPage(material, page) {
  const done = page >= material.pages
  db.set('sProgress', (all) => {
    const old = all[material.id]
    const status = done || old?.status === 'selesai' ? 'selesai' : 'dibuka'
    return { ...all, [material.id]: { downloaded: false, ...old, page, status, openedAt: today() } }
  })
  const note =
    db.get('sProgress')[material.id].status === 'selesai'
      ? 'PDF selesai dibaca'
      : `dibaca sampai hal. ${page}/${material.pages}`
  const entry = {
    type: 'module',
    refId: material.id,
    title: `Modul — ${material.title}`,
    note,
    icon: 'file-text'
  }
  db.set('sHistory', (list) => {
    const same = list.find((h) => h.type === 'module' && h.refId === material.id)
    if (!same)
      return [
        { id: Math.max(0, ...list.map((h) => h.id)) + 1, date: today(), points: 0, ...entry },
        ...list
      ]
    return [{ ...same, ...entry, date: today() }, ...list.filter((h) => h !== same)]
  })
}

export function markDownloaded(id) {
  db.set('sProgress', (all) => ({
    ...all,
    [id]: { page: 1, status: 'belum', openedAt: null, ...all[id], downloaded: true }
  }))
}

export const startPage = (material, topic) =>
  topic ? pageOfTopic(topic, material.pages) : material.page

/* ---------- Notifikasi & akun ---------- */

export const readNotification = (id) =>
  db.set('sNotifications', (list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n)))
export const readAll = () =>
  db.set('sNotifications', (list) => list.map((n) => ({ ...n, unread: false })))

function notify(title, body, icon, tone, href) {
  db.set('sNotifications', (list) => [
    {
      id: Math.max(0, ...list.map((n) => n.id)) + 1,
      title,
      body,
      date: today(),
      group: 'Minggu ini',
      icon,
      tone,
      href,
      unread: true
    },
    ...list
  ])
}

/** Pembayaran simulasi: langsung berhasil, sama seperti mode preview situs asli. */
export function purchase({ type, packageId, period, method }) {
  const user = db.get('sUser')
  if (type === 'coin') {
    const pack = STATIC.coinPacks.find((p) => p.id === packageId)
    patchUser({ coin: user.coin + pack.coin })
    notify(
      `${pack.coin} coin masuk`,
      `Pembayaran ${method} berhasil. Coin kamu sudah bertambah.`,
      'coins',
      'warning',
      '/student/plans?tab=coin'
    )
    return { message: `${pack.coin} coin sudah masuk ke akunmu.` }
  }
  const pack = STATIC.packages.find((p) => p.id === packageId)
  const { months } = PERIODS.find((p) => p.key === period)
  const from = new Date(
    `${user.package === pack.name && user.planUntil > today() ? user.planUntil : today()}T00:00:00`
  )
  from.setMonth(from.getMonth() + months)
  const until = `${from.getFullYear()}-${String(from.getMonth() + 1).padStart(2, '0')}-${String(from.getDate()).padStart(2, '0')}`
  patchUser({ package: pack.name, planUntil: until })
  notify(
    `Paket ${pack.name} aktif`,
    `Pembayaran ${method} berhasil.`,
    'trophy',
    'accent',
    '/student/plans'
  )
  return { message: `Paket ${pack.name} sudah aktif.` }
}

export function changePassword({ next, confirm }) {
  if (next.length < 8) return { error: 'Minimal 8 karakter.' }
  if (next !== confirm) return { error: 'Ulangan kata sandi tidak sama.' }
  return { ok: true }
}

/* ---------- Video ---------- */

export function saveVideoProgress(id, seconds, done) {
  db.set('sVideoProgress', (all) => ({
    ...all,
    [id]: { saved: false, ...all[id], seconds, done: done || Boolean(all[id]?.done) }
  }))
}
export const toggleSavedVideo = (id) =>
  db.set('sVideoProgress', (all) => ({
    ...all,
    [id]: { seconds: 0, done: false, ...all[id], saved: !all[id]?.saved }
  }))

/* ---------- Memulai pengerjaan ---------- */

const fromBank = (q) => {
  const d = q.detail
  return {
    ref: q.id,
    type: d.type,
    prompt: d.prompt,
    media: d.media,
    options: d.options ?? [],
    answer: d.answer,
    explanation: d.explanation,
    subbab: d.subbab,
    bab: d.bab
  }
}

function createAttempt(attempt) {
  const id = Date.now()
  db.set('sAttempts', (all) => ({
    ...all,
    [id]: { id, startedAt: id, answers: {}, doubts: [], ...attempt }
  }))
  return id
}

export const saveAttempt = (id, patch) =>
  db.set('sAttempts', (all) => (all[id] ? { ...all, [id]: { ...all[id], ...patch } } : all))

export function startDaily({ mapel, bidang, bab, subbab, topik, level }) {
  const user = db.get('sUser')
  const used = dailyUsed(db.get('sHistory'))
  const cost = used < FREE_DAILY ? 0 : EXTRA_COST
  if (user.coin < cost) return { error: `Coin kamu ${user.coin}, kurang untuk quiz tambahan.` }

  const usable = db
    .get('questions')
    .filter(
      (q) =>
        q.detail &&
        q.detail.subject === mapel &&
        String(q.detail.tag ?? 'Daily Quiz').includes('Daily Quiz')
    )
  // Longgarkan filter bertahap supaya soal selalu cukup.
  const tiers = [
    (d) =>
      d.bab === bab &&
      d.level === level &&
      (!subbab || d.subbab === subbab) &&
      (!topik || d.topik === topik),
    (d) => d.bab === bab && d.level === level,
    (d) => d.bab === bab
  ]
  const picked = []
  for (const match of tiers) {
    for (const q of shuffle(usable.filter((x) => match(x.detail)))) {
      if (picked.length < DAILY_COUNT && !picked.includes(q)) picked.push(q)
    }
    if (picked.length >= DAILY_COUNT) break
  }
  if (!picked.length) return { error: `Belum ada soal ${bab} di bank soal. Pilih bab lain dulu.` }
  if (cost) patchUser({ coin: user.coin - cost })
  return {
    id: createAttempt({
      type: 'daily',
      title: `${bab} · ${level}`,
      mapel,
      bidang,
      bab,
      level,
      minutes: DAILY_MINUTES,
      questions: picked.map(fromBank),
      back: '/student/daily-quiz'
    })
  }
}

export function checkCode(quizId, code) {
  const quiz = db.get('quizzes').find((q) => q.id === quizId)
  if (!quiz) return { error: 'Sesi tidak ditemukan.' }
  if (String(quiz.detail.accessCode).toUpperCase() !== code.toUpperCase())
    return { error: 'Kode salah. Cek lagi kode dari tutor.' }
  if (quiz.detail.endsAt && Date.parse(quiz.detail.endsAt) < Date.now())
    return { error: 'Sesi ini sudah ditutup.' }
  return { ok: true }
}

export function startExam(quizId, code) {
  const check = checkCode(quizId, code)
  if (check.error) return check
  const quiz = db.get('quizzes').find((q) => q.id === quizId)
  const bank = db.get('questions')
  const questions = shuffle(
    (quiz.detail.questionIds ?? [])
      .map((id) => bank.find((q) => q.id === id))
      .filter((q) => q?.detail)
  )
  if (!questions.length) return { error: 'Sesi ini belum punya soal.' }
  return {
    id: createAttempt({
      type: quiz.detail.kind,
      quizId,
      title: quiz.name,
      mapel: quiz.detail.subject,
      minutes: quiz.detail.durationMin,
      questions: questions.map(fromBank),
      back: '/student/exams'
    })
  }
}

export function startRumath(jenis, level) {
  const user = db.get('sUser')
  if (user.coin < RUMATH_COST) return { error: 'Coin kamu kurang. Isi coin dulu di Paket & Coin.' }
  const questions = makeRumathQuestions(jenis, level, db.get('rumathQuestions')).map((q) => ({
    type: q.key === undefined ? 'rumath' : 'isian',
    prompt: q.prompt,
    answer: q.key
  }))
  if (!questions.length) return { error: 'Belum ada soal untuk jenis ini.' }
  patchUser({ coin: user.coin - RUMATH_COST })
  return {
    id: createAttempt({
      type: 'rumath',
      title: `${jenis} Lv ${level}`,
      jenis,
      level,
      minutes: 15,
      questions,
      back: '/student/rumath'
    })
  }
}

/* ---------- Mengumpulkan & menilai ---------- */

function gradeOne(q, given) {
  if (q.type === 'rumath') {
    const layout = rumathLayout(q.prompt)
    const values = given ?? []
    const answered = rumathAnswer(layout, values) !== ''
    const correct = layout.final.every((i) => values[i] === layout.expect[i])
    return {
      status: correct ? 'benar' : answered ? 'salah' : 'kosong',
      type: 'rumath',
      prompt: q.prompt,
      values,
      steps: rumathSteps(layout),
      note: 'Langkah mengisi kotaknya'
    }
  }
  const empty = given === undefined || given === null || given === ''
  const status = empty ? 'kosong' : isCorrect(q, given) ? 'benar' : 'salah'
  const base = {
    status,
    prompt: q.prompt,
    media: q.media,
    note: 'Ditulis tutor Rumbasha',
    steps: String(q.explanation || 'Pembahasan belum ditulis.')
      .split('\n')
      .filter(Boolean)
  }
  if (q.type === 'isian')
    return {
      ...base,
      type: 'isian',
      key: String(q.answer).split('|')[0],
      given: empty ? '' : String(given).trim()
    }
  const list = (v) =>
    String(v ?? '')
      .split(',')
      .filter((s) => s !== '')
      .map(Number)
  const keys = list(q.answer)
  const mine = list(given)
  const labels = q.type === 'bs' ? ['Benar', 'Salah'] : q.options
  return {
    ...base,
    type: 'pg',
    options: labels.map((o, i) => ({
      text: typeof o === 'string' ? o : (o.text ?? ''),
      imageId: o.imageId,
      mine: mine.includes(i),
      key: keys.includes(i)
    }))
  }
}

export function submitAttempt(id) {
  const attempt = db.get('sAttempts')[id]
  if (!attempt) return null
  const questions = attempt.questions.map((q, i) => gradeOne(q, attempt.answers[i]))
  const count = (s) => questions.filter((q) => q.status === s).length
  const benar = count('benar')
  const score = Math.round((benar / questions.length) * 100)
  const points =
    attempt.type === 'daily'
      ? Math.round(score / 2)
      : attempt.type === 'rumath'
        ? benar * 10
        : Math.round(score * 1.4)
  const seconds = Math.min(
    attempt.minutes * 60,
    Math.round((Date.now() - attempt.startedAt) / 1000)
  )
  const boards = db.get('sBoards')
  const board = attempt.type === 'rumath' ? null : boards[attempt.type]

  // Peringkat di antara peserta papan yang sama.
  const rank = board?.me.rank ?? 1
  const total = STATIC.rank[attempt.type]?.of ?? 1

  const wrong = {}
  attempt.questions.forEach((q, i) => {
    if (questions[i].status === 'benar') return
    const name = q.subbab || q.bab || attempt.jenis || attempt.title
    wrong[name] = (wrong[name] ?? 0) + 1
  })
  const materials = db.get('materials')
  const repeat = Object.entries(wrong)
    .slice(0, 3)
    .map(([title, n]) => {
      const m =
        materials.find((x) => x.title === title) ??
        materials.find((x) => x.bab === title && x.status === 'Publish')
      return { title: m?.title ?? title, wrong: n, href: m ? `/student/modules/${m.id}` : '' }
    })

  const good = score >= 70
  const topic = attempt.bab ?? attempt.jenis ?? attempt.mapel
  const name = db.get('sUser').name.split(' ')[0]
  const resultId = Math.max(0, ...db.get('sResults').map((r) => r.id)) + 1
  const result = {
    id: resultId,
    type: attempt.type,
    quizId: attempt.quizId,
    mapel: attempt.mapel,
    title: attempt.title,
    date: today(),
    score,
    mascot: good ? 'juara' : 'sedih',
    headline: good ? `Mantap, ${name}!` : 'Belum pas, tapi sudah selesai.',
    message: good
      ? `Poin +${points} sudah masuk peringkat.`
      : `Banyak salah di ${topic}. Baca lagi materinya, lalu coba Daily Quiz level Mudah.`,
    stats: {
      benar,
      salah: count('salah'),
      kosong: count('kosong'),
      poin: points,
      rank: `#${rank}/${total}`,
      waktu: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
    },
    repeat,
    board: attempt.quizId ? `/student/leaderboard?quiz=${attempt.quizId}` : '/student/leaderboard',
    listNote: `${attempt.type === 'tryout' ? 'Skor' : 'Nilai'} ${score} · peringkat #${rank} dari ${total}`,
    questions: questions.map((q) =>
      attempt.type === 'daily' ? { ...q, video: '3 menit', material: repeat[0]?.href ?? '' } : q
    )
  }
  db.set('sResults', (list) => [result, ...list])

  const label = { daily: 'Daily Quiz', ujikom: 'Uji Kom', tryout: 'Tryout', rumath: 'RUMATH' }[
    attempt.type
  ]
  addHistory({
    type: attempt.type,
    refId: resultId,
    title: `${label} — ${attempt.title}`,
    note: attempt.type === 'rumath' ? `${benar}/${questions.length} benar` : `nilai ${score}`,
    points,
    icon: { daily: 'zap', rumath: 'calculator' }[attempt.type] ?? 'clipboard-check'
  })

  if (attempt.type === 'daily') {
    db.set('sBoards', (all) => {
      const me = { ...all.daily.me, score: all.daily.me.score + points }
      const rows = all.daily.rows.map((r) => (r.rank === me.rank ? { ...r, score: me.score } : r))
      return { ...all, daily: { ...all.daily, me, rows } }
    })
  }
  db.set('sAttempts', (all) => {
    const next = { ...all }
    delete next[id]
    return next
  })
  return resultId
}
