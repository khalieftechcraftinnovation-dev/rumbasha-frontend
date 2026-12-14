// RUMATH: operasi, level, dan susunan kotak hitung bersusun (dari situs asli).

export const RUMATH_COST = 50
export const RUMATH_COUNT = 10

export const OPERATIONS = [
  { name: 'Penjumlahan', symbol: '+', token: '+' },
  { name: 'Pengurangan', symbol: '−', token: '-' },
  { name: 'Perkalian', symbol: '×', token: '\\times' },
  { name: 'Pembagian', symbol: '÷', token: '\\div' },
  { name: 'Soal cerita', symbol: '?', token: null }
]

export const LEVELS = [
  { level: 1, name: 'Mudah', range: '1–10', max: 10 },
  { level: 2, name: 'Sedang', range: '10–100', max: 100 },
  { level: 3, name: 'Sulit', range: '100–1.000', max: 1000 }
]

const SIGNS = { '+': '+', '-': '-', '\\times': '×', '\\div': '÷' }

/** Angka yang sudah tercetak, rata kanan pada kolom `end`. */
function digits(value, end, cols) {
  const text = String(value)
  const slots = Array(cols).fill(null)
  ;[...text].forEach((v, i) => {
    slots[end - text.length + 1 + i] = { t: 'digit', v }
  })
  return slots
}

/** Baris kotak isian; urutan pengisian bisa kanan-ke-kiri. */
function boxes(expect, value, end, cols, direction) {
  const text = String(value)
  const slots = Array(cols).fill(null)
  const columns = [...text].map((_, i) => end - text.length + 1 + i)
  const order = direction === 'rtl' ? [...columns.keys()].reverse() : [...columns.keys()]
  const ids = Array(text.length)
  order.forEach((i) => {
    ids[i] = expect.length
    expect.push(text[i])
    slots[columns[i]] = { t: 'box', i: ids[i] }
  })
  return { slots, ids }
}

function division(a, b) {
  const text = [...String(a)].map(Number)
  const cols = text.length
  const expect = []
  const quotient = Array(cols).fill(null)
  const final = []
  const steps = []
  let rest = 0
  let started = false
  for (let i = 0; i < cols; i++) {
    rest = 10 * rest + text[i]
    if (!started && rest < b && i < cols - 1) continue
    const first = !started
    started = true
    if (!first) steps.push({ slots: boxes(expect, rest, i, cols, 'ltr').slots })
    const q = Math.floor(rest / b)
    final.push(expect.length)
    quotient[i] = { t: 'box', i: expect.length }
    expect.push(String(q))
    steps.push({ slots: boxes(expect, q * b, i, cols, 'ltr').slots, sign: '−', under: true })
    rest -= q * b
  }
  steps.push({ slots: boxes(expect, rest, cols - 1, cols, 'ltr').slots })
  return {
    op: '÷',
    a,
    b,
    cols,
    rows: [{ slots: quotient }, { slots: digits(a, cols - 1, cols), dividend: true }, ...steps],
    expect,
    final
  }
}

function stacked(a, op, b) {
  const result = op === '+' ? a + b : op === '-' ? a - b : a * b
  const partials =
    op === '×' && b >= 10
      ? [...String(b)].reverse().map((d, shift) => ({ v: a * Number(d), shift }))
      : []
  const cols = Math.max(
    String(a).length,
    String(b).length,
    String(result).length,
    ...partials.map((p) => String(p.v).length + p.shift)
  )
  const end = cols - 1
  const expect = []
  const rows = [
    { slots: digits(a, end, cols) },
    { slots: digits(b, end, cols), sign: op === '-' ? '−' : op, under: true }
  ]
  partials.forEach((p, i) => {
    const last = i === partials.length - 1
    rows.push({
      slots: boxes(expect, p.v, end - p.shift, cols, 'rtl').slots,
      sign: last ? '+' : undefined,
      under: last
    })
  })
  const total = boxes(expect, result, end, cols, 'rtl')
  rows.push({ slots: total.slots })
  return { op, a, b, cols, rows, expect, final: total.ids }
}

/** "$12 + 7 = ?$" -> susunan kotak; selain itu null (soal cerita). */
export function rumathLayout(prompt) {
  const m = prompt.match(/^\$(\d+) (\+|-|\\times|\\div) (\d+) = \?\$$/)
  if (!m) return null
  const [a, op, b] = [Number(m[1]), SIGNS[m[2]], Number(m[3])]
  return op === '÷' ? division(a, b) : stacked(a, op, b)
}

/** Jawaban akhir dari isi kotak; '' selama belum lengkap. */
export function rumathAnswer(layout, values) {
  const parts = layout.final.map((i) => values[i] ?? '')
  return parts.every((v) => v !== '') ? parts.join('') : ''
}

const PLACES = ['Satuan', 'Puluhan', 'Ratusan', 'Ribuan', 'Puluh ribuan']

function divisionSteps(a, b) {
  const text = String(a)
  const steps = []
  let rest = 0
  for (let i = 0; i < text.length; i++) {
    rest = 10 * rest + Number(text[i])
    if (!steps.length && rest < b && i < text.length - 1) continue
    const q = Math.floor(rest / b)
    const head = steps.length ? `Turunkan ${text[i]} → ${rest}.` : `Ambil ${rest}.`
    steps.push(
      `${head} ${rest} ÷ ${b} = ${q}, tulis ${q} di atas. ${q} × ${b} = ${q * b}, ${rest} − ${q * b} = ${rest - q * b}.`
    )
    rest -= q * b
  }
  return [...steps, `Sisanya ${rest}, jadi ${a} ÷ ${b} = ${Math.floor(a / b)}.`]
}

/** Penjumlahan, pengurangan, dan perkalian satu angka: dikerjakan kolom demi kolom. */
function columnSteps(a, op, b) {
  const top = [...String(a)].reverse().map(Number)
  const bottom = [...String(b)].reverse().map(Number)
  const cols = op === '×' ? top.length : Math.max(top.length, bottom.length)
  const steps = []
  let carry = 0
  for (let i = 0; i < cols; i++) {
    const x = top[i] ?? 0
    const y = op === '×' ? b : (bottom[i] ?? 0)
    if (op === '−') {
      const have = x - carry
      const borrow = have < y
      const note = carry ? ` − 1 (dipinjam)` : ''
      steps.push(
        borrow
          ? `${PLACES[i]}: ${x}${note} lebih kecil dari ${y}, pinjam 1. ${have + 10} − ${y} = ${have + 10 - y}. Tulis ${have + 10 - y}.`
          : `${PLACES[i]}: ${x}${note} − ${y} = ${have - y}. Tulis ${have - y}.`
      )
      carry = borrow ? 1 : 0
      continue
    }
    const value = (op === '+' ? x + y : x * y) + carry
    const added = carry ? ` + ${carry} (simpanan)` : ''
    // Kolom paling kiri perkalian ditulis utuh.
    const whole = op === '×' && i === cols - 1
    carry = whole ? 0 : Math.floor(value / 10)
    steps.push(
      `${PLACES[i]}: ${x} ${op} ${y}${added} = ${value}. Tulis ${whole ? value : value % 10}${carry ? `, simpan ${carry}` : ''}.`
    )
  }
  if (op === '+' && carry) steps.push(`Simpanan ${carry} ditulis paling depan.`)
  return steps
}

/** Langkah pengerjaan untuk halaman pembahasan. */
export function rumathSteps(layout) {
  const { a, b, op } = layout
  if (op === '÷') return divisionSteps(a, b)
  const sign = op === '-' ? '−' : op
  const result = Number(layout.final.map((i) => layout.expect[i]).join(''))
  const steps =
    op === '×' && b >= 10
      ? [
          ...[...String(b)]
            .reverse()
            .map(
              (d, shift) =>
                `${a} × ${d} = ${a * Number(d)}${shift ? `, geser ${shift} kotak ke kiri` : ''}.`
            ),
          'Jumlahkan kedua baris hasil kali.'
        ]
      : columnSteps(a, sign, b)
  return [...steps, `Jadi ${a} ${sign} ${b} = ${result}.`]
}

const pick = (min, max) => min + Math.floor(Math.random() * (max - min + 1))

/** Soal hitung acak untuk latihan baru. */
export function makeRumathQuestions(jenis, level, bank = [], count = RUMATH_COUNT) {
  const op = OPERATIONS.find((o) => o.name === jenis)
  if (!op?.token) {
    const stories = bank.filter((q) => q.kind === 'Soal cerita')
    return [...stories]
      .sort(() => Math.random() - 0.5)
      .slice(0, count)
      .map((q) => ({ prompt: q.text, key: String(q.key) }))
  }
  const max = LEVELS[level - 1].max
  const min = level === 1 ? 1 : LEVELS[level - 2].max
  return Array.from({ length: count }, () => {
    let a = pick(min, max)
    let b = pick(min, max)
    if (op.token === '-' && b > a) [a, b] = [b, a]
    if (op.token === '\\times') {
      a = level === 1 ? pick(1, 10) : pick(10, 99)
      b = level === 3 ? pick(10, 99) : pick(2, 9)
    }
    if (op.token === '\\div') {
      b = level === 3 ? pick(11, 25) : pick(2, 9)
      const q = level === 1 ? pick(1, 10) : level === 2 ? pick(10, 30) : pick(10, 40)
      a = b * q
    }
    return { prompt: `$${a} ${op.token} ${b} = ?$` }
  })
}
