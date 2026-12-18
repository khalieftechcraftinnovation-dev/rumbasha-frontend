// Baris soal dalam bentuk body POST /questions (lihat docs/postman, "Bank soal"), dipakai untuk hasil
// cek import dan form tambah/edit manual:
// { question, formula, image_id|image_url, table, explanation, display_order, placement, difficulty,
//   used_for, status, answer }. Bentuk `answer` bergantung pada tipe soal.
import { PLACEMENT } from '@/shared/admin/usePlacementOptions'

export { PLACEMENT }

export const TYPE_LABEL = {
  single_choice: 'Pilihan ganda',
  multiple_choice: 'PG kompleks',
  true_false: 'Benar / Salah',
  free_text: 'Isian'
}

export const KEYS = ['A', 'B', 'C', 'D', 'E']
export const MAX_OPTIONS = KEYS.length
export const minOptions = (type) => (type === 'true_false' ? 1 : 2)

export const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Mudah' },
  { value: 'medium', label: 'Sedang' },
  { value: 'hard', label: 'Sulit' }
]

export const USED_FOR_OPTIONS = [
  { value: 'daily_quiz', label: 'Daily Quiz' },
  { value: 'uji_kom', label: 'Uji Kom' },
  { value: 'tryout', label: 'Tryout' }
]

const REQUIRED_PLACEMENT = PLACEMENT.slice(0, 5)

const orNull = (value) => (typeof value === 'string' ? value.trim() || null : (value ?? null))
const filled = (text) => Boolean(String(text ?? '').trim())

/** Aturan pemeriksaan satu soal; hasilnya daftar pesan (kosong = siap diunggah). */
export function validateQuestion(row) {
  const errors = []
  const answer = row.answer ?? {}
  const options = answer.options ?? []

  if (!filled(row.question)) errors.push('Pertanyaan wajib diisi')
  if (!filled(row.explanation)) errors.push('Pembahasan wajib diisi')
  if (!DIFFICULTY_OPTIONS.some((o) => o.value === row.difficulty))
    errors.push('Tingkat kesulitan wajib dipilih')
  if (!row.used_for?.length) errors.push('Pilih minimal satu penggunaan soal')
  if (REQUIRED_PLACEMENT.some((k) => !row.placement?.[k]))
    errors.push('Penempatan (jenjang sampai bidang studi dan bab) belum lengkap')

  if (row.type !== 'free_text') {
    if (options.length < minOptions(row.type))
      errors.push(`Minimal ${minOptions(row.type)} opsi jawaban`)
    if (options.some((o) => !filled(o.content))) errors.push('Ada opsi jawaban yang kosong')
  }
  const keys = options.map((o) => o.key)
  if (row.type === 'single_choice' && !keys.includes(answer.correct_key))
    errors.push('Kunci jawaban belum dipilih')
  if (
    row.type === 'multiple_choice' &&
    !(answer.correct_keys?.length && answer.correct_keys.every((k) => keys.includes(k)))
  )
    errors.push('Pilih minimal satu kunci jawaban')
  if (row.type === 'free_text' && !answer.accepted_answers?.some(filled))
    errors.push('Isi minimal satu jawaban yang diterima')
  return errors
}

/** Baris -> nilai awal form. Opsi dikunci menurut urutan (A, B, C…), kunci jawaban disimpan sebagai indeks. */
export function rowToValues(row) {
  const answer = row.answer ?? {}
  const source = answer.options ?? []
  const indexOf = (key) => source.findIndex((o) => o.key === key)
  const flags = Object.fromEntries((answer.correct_keys ?? []).map((c) => [c?.key, c?.correct]))
  return {
    question: row.question ?? '',
    formula: row.formula ?? '',
    image_url: row.image_url ?? '',
    image_id: row.image_id ?? null,
    // Hanya untuk tampilan: gambar dari Image Library yang sedang terpasang
    image_preview: row._image ?? null,
    explanation: row.explanation ?? '',
    difficulty: row.difficulty,
    used_for: row.used_for ?? [],
    active: row.status !== 'inactive',
    placement: Object.fromEntries(PLACEMENT.map((k) => [k, row.placement?.[k] ?? undefined])),
    options: source.map((o) => ({
      content: o.content ?? '',
      image_id: o.image_id ?? null,
      correct: Boolean(flags[o.key])
    })),
    correct_index: indexOf(answer.correct_key) >= 0 ? indexOf(answer.correct_key) : undefined,
    correct_indexes:
      row.type === 'multiple_choice'
        ? (answer.correct_keys ?? []).map(indexOf).filter((i) => i >= 0)
        : [],
    input_type: answer.input_type ?? 'number',
    accepted_answers: answer.accepted_answers ?? [],
    tolerance: answer.tolerance ?? 0
  }
}

/** Nilai form -> baris baru; field yang tidak bisa diedit di form (tabel, urutan tampil) ikut terbawa dari baris lama. */
export function toRow(row, values) {
  const options = (values.options ?? []).map((o, i) => ({
    key: KEYS[i],
    content: o.content ?? '',
    image_id: o.image_id ?? null
  }))
  let answer
  if (row.type === 'single_choice') {
    answer = {
      options,
      correct_key: Number.isInteger(values.correct_index)
        ? (KEYS[values.correct_index] ?? null)
        : null
    }
  } else if (row.type === 'multiple_choice') {
    answer = {
      ...row.answer,
      options,
      correct_keys: [...(values.correct_indexes ?? [])]
        .filter((i) => i < options.length)
        .sort((a, b) => a - b)
        .map((i) => KEYS[i])
    }
  } else if (row.type === 'true_false') {
    answer = {
      options,
      correct_keys: (values.options ?? []).map((o, i) => ({
        key: KEYS[i],
        correct: Boolean(o.correct)
      }))
    }
  } else {
    const inputType = values.input_type ?? row.answer?.input_type
    answer = {
      ...row.answer,
      input_type: inputType,
      accepted_answers: values.accepted_answers ?? []
    }
    if (inputType === 'number') answer.tolerance = Number(values.tolerance) || 0
    else delete answer.tolerance
  }

  const placement = Object.fromEntries(PLACEMENT.map((k) => [k, values.placement?.[k] ?? null]))
  const url = orNull(values.image_url)
  const next = {
    ...row,
    question: values.question ?? '',
    formula: orNull(values.formula),
    image_id: url ? null : (values.image_id ?? null),
    explanation: values.explanation ?? '',
    difficulty: values.difficulty,
    used_for: values.used_for ?? [],
    status: values.active ? 'active' : 'inactive',
    placement,
    answer
  }
  if (url) next.image_url = url
  else delete next.image_url
  delete next._image
  return next
}

/** Nama field error backend (`placement.chapter_id`, `answer.correct_key`) -> nama field di form. */
export function formField(field) {
  if (field.startsWith('placement.')) return ['placement', field.slice('placement.'.length)]
  return (
    {
      question: 'question',
      formula: 'formula',
      image_url: 'image_url',
      explanation: 'explanation',
      difficulty: 'difficulty',
      used_for: 'used_for',
      status: 'active',
      'answer.correct_key': 'correct_index',
      'answer.correct_keys': 'correct_indexes',
      'answer.accepted_answers': 'accepted_answers'
    }[field] ?? null
  )
}

/** Soal kosong untuk form tambah manual. */
export function blankRow(type) {
  const options = (count) =>
    Array.from({ length: count }, (_, i) => ({
      key: KEYS[i],
      content: '',
      image_id: null
    }))
  let answer
  if (type === 'single_choice') answer = { options: options(4), correct_key: null }
  else if (type === 'multiple_choice') answer = { options: options(4), correct_keys: [] }
  else if (type === 'true_false')
    answer = {
      options: options(2),
      correct_keys: [
        { key: 'A', correct: true },
        { key: 'B', correct: false }
      ]
    }
  else answer = { input_type: 'number', accepted_answers: [], tolerance: 0 }
  return {
    type,
    question: '',
    formula: null,
    image_id: null,
    table: null,
    explanation: '',
    difficulty: 'easy',
    used_for: ['daily_quiz'],
    status: 'active',
    placement: {},
    answer
  }
}

/**
 * Detail soal (GET /questions/{id}) -> baris form. Penempatan di detail berisi {id, name} per level,
 * sedangkan body simpan memakai id saja.
 */
export function detailToRow(detail) {
  const place = detail.placement ?? {}
  const idOf = (key) => place[key.replace(/_id$/, '')]?.id ?? place[key] ?? null
  return {
    type: detail.type,
    question: detail.question ?? '',
    formula: detail.formula ?? null,
    image_id: detail.image_id ?? detail.image?.id ?? null,
    // Gambar dari Image Library dipertahankan sebagai id (supaya tercatat "dipakai"), bukan sebagai link
    ...(!(detail.image_id ?? detail.image?.id) && (detail.image_url || detail.image?.url)
      ? { image_url: detail.image_url ?? detail.image.url }
      : {}),
    _image: detail.image ?? null,
    table: detail.table ?? null,
    explanation: detail.explanation ?? '',
    display_order: detail.display_order,
    difficulty: detail.difficulty,
    used_for: detail.used_for ?? [],
    status: detail.status ?? 'active',
    placement: Object.fromEntries(PLACEMENT.map((k) => [k, idOf(k)])),
    answer: detail.answer
  }
}

export const USED_FOR_LABEL = {
  daily_quiz: 'Daily Quiz',
  uji_kom: 'Uji Kom',
  tryout: 'Tryout',
  rumath: 'RUMATH'
}

export const DIFFICULTY_LABEL = { easy: 'Mudah', medium: 'Sedang', hard: 'Sulit' }
export const DIFFICULTY_TONE = { easy: 'success', medium: 'warning', hard: 'danger' }
