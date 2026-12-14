// Pengganti server action "saveLead" & "gradeTrial" situs asli (dijalankan di browser).
import { QUIZ_BANK, QUIZ_SUGGESTION } from '@/content/quizBank'
import { leadService } from '@/services'

export const QUIZ_SIZE = 10
export const QUIZ_SECONDS = 600 // 10 menit
export const GRADES = { SD: [1, 2, 3, 4, 5, 6], SMP: [7, 8, 9], SMA: [10, 11, 12] }

/** 10 soal acak dari bank (di situs asli dipilih server per kunjungan). */
export function pickQuestions(n = QUIZ_SIZE) {
  const pool = [...QUIZ_BANK]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, n)
}

const ERR = {
  name: { id: 'Nama lengkap wajib diisi.', en: 'Full name is required.' },
  phone: { id: 'Nomor WhatsApp belum valid.', en: 'Please enter a valid WhatsApp number.' },
  jenjang: { id: 'Pilih jenjang.', en: 'Choose a level.' },
  grade: { id: 'Pilih kelas.', en: 'Choose a grade.' }
}

/** Validasi + simpan data calon murid. Mengembalikan { ok, id, name } atau { errors }. */
export async function saveLead(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = ERR.name
  const digits = data.phone.replace(/\D/g, '')
  if (digits.length < 9 || digits.length > 15) errors.phone = ERR.phone
  if (!data.jenjang) errors.jenjang = ERR.jenjang
  if (!data.grade) errors.grade = ERR.grade
  if (Object.keys(errors).length) return { ok: false, errors }
  try {
    await leadService.submit({ ...data, phone: digits })
  } catch {
    /* mock/backend opsional */
  }
  return { ok: true, id: `lead-${Date.now()}`, name: data.name.trim() }
}

/** Nilai jawaban: { correct, total, strong, weak } — strong/weak = mapel terbaik/terlemah. */
export async function gradeTrial(questions, answers) {
  const byMapel = {}
  let correct = 0
  questions.forEach((q) => {
    const ok = answers[q.id] === String(q.answer)
    if (ok) correct++
    const m = (byMapel[q.mapel] = byMapel[q.mapel] || { right: 0, total: 0 })
    m.total++
    if (ok) m.right++
  })
  const ranked = Object.entries(byMapel).map(([mapel, s]) => ({
    mapel,
    ratio: s.right / s.total,
    right: s.right,
    wrong: s.total - s.right
  }))
  const strong =
    ranked.filter((r) => r.right > 0).sort((a, b) => b.ratio - a.ratio)[0]?.mapel ?? null
  const weak =
    ranked.filter((r) => r.wrong > 0 && r.mapel !== strong).sort((a, b) => a.ratio - b.ratio)[0]
      ?.mapel ?? null
  return { correct, total: questions.length, strong, weak }
}

export const SUGGESTION = QUIZ_SUGGESTION
