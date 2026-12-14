// Isi halaman materi (pratinjau PDF). Polanya diturunkan dari situs asli:
// halaman 1 sampul, 2–5 topik, halaman terakhir rangkuman.

export const TOPICS = [
  'Pengantar',
  'Pengertian',
  'Contoh soal',
  'Langkah penyelesaian',
  'Latihan mandiri',
  'Rangkuman'
]

const FORMULAS = {
  Pecahan: [
    '\\f{2}{3} + \\f{1}{4} = \\f{8}{12} + \\f{3}{12} = \\f{11}{12}',
    '\\f{a}{b} + \\f{c}{d} = \\f{ad + bc}{bd}',
    '\\f{5}{6} - \\f{1}{3} = \\f{5}{6} - \\f{2}{6} = \\f{1}{2}'
  ],
  Perbandingan: ['\\f{a}{b} = \\f{c}{d} \\Rightarrow ad = bc', '3 : 5 = 12 : 20'],
  Aljabar: ['2(4x - 2y) - 5(2x + y) = -2x - 9y', '(x + 3)(x - 2) = x^2 + x - 6'],
  'Persamaan Linear': [
    '2x + 5 = 11 \\Rightarrow 2x = 6 \\Rightarrow x = 3',
    '3x - 4 = 2x + 1 \\Rightarrow x = 5'
  ],
  'Persamaan Kuadrat': ['x^2 + 5x + 6 = (x + 2)(x + 3)', 'x = \\f{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'],
  'Bangun Datar': ['L = \\pi r^2 = \\f{22}{7} \\times 7 \\times 7 = 154', 'K = 2(p + l)'],
  'Teorema Pythagoras': ['c^2 = a^2 + b^2', 'c = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10'],
  Statistika: ['\\bar{x} = \\f{\\Sigma x}{n}', '\\f{70 + 80 + 90}{3} = 80'],
  'Gaya dan Hukum Newton': ['\\Sigma F = m \\times a', 'a = \\f{F}{m} = \\f{20}{4} = 5$ m/s²'],
  'Gerak Lurus': ['v = \\f{s}{t}', 'v_t = v_0 + at'],
  Listrik: ['V = I \\times R', 'P = V \\times I'],
  'Zat dan Wujudnya': ['\\rho = \\f{m}{V}', '\\f{200}{50} = 4$ g/cm³']
}

const TIPS = { Pecahan: 'Ingat: samakan penyebut dulu pakai KPK.' }
const DEFAULT_TIP = 'Ingat: tulis yang diketahui dan ditanya sebelum menghitung.'
const ASK = 'Tandai bagian yang belum paham, lalu tanyakan ke tutor.'

// Rumus bersatuan sudah memuat "$" penutup di tengah teks.
const wrap = (f) => (f.includes('$') ? `$${f}` : `$${f}$`)

/** Nomor topik (nama) untuk sebuah halaman. */
export const topicOf = (page, pages) =>
  page >= pages ? 'Rangkuman' : TOPICS[Math.min(page, 5) - 1]
/** Halaman awal sebuah topik. */
export const pageOfTopic = (topic, pages) =>
  topic === 'Rangkuman' ? pages : Math.min(pages, TOPICS.indexOf(topic) + 1)

export function pdfBlocks(material, page) {
  const { title, bab, mapel, pages, author = 'Tim Rumbasha', jenjang = 'SMP' } = material
  const lower = title.toLowerCase()
  const formulas = FORMULAS[bab] ?? []
  const math = (i) =>
    formulas.length ? [{ kind: 'math', text: wrap(formulas[i % formulas.length]) }] : []
  const label = { kind: 'label', text: `${bab.toUpperCase()} · ${mapel.toUpperCase()}` }

  if (page <= 1) {
    return [
      label,
      { kind: 'h', text: title },
      // Materi SD di situs asli memakai kalimat sampul yang berbeda.
      {
        kind: 'p',
        text:
          material.summary ||
          (jenjang === 'SD'
            ? `Materi ${lower} untuk siswa SMP.`
            : `Ringkasan ${lower} untuk kelas 7–9, lengkap dengan contoh soal dan latihan.`)
      },
      {
        kind: 'list',
        items: [
          'Tujuan: memahami konsep dan menyelesaikan soal dasar sampai soal cerita.',
          `Jumlah halaman: ${pages}.`,
          `Disusun oleh ${author}.`
        ]
      },
      {
        kind: 'note',
        text: 'Baca contoh soal dengan teliti, lalu coba latihan tanpa melihat pembahasan.'
      }
    ]
  }
  if (page >= pages) {
    return [
      label,
      { kind: 'h', text: 'Rangkuman' },
      {
        kind: 'list',
        items: [
          `Pahami dulu konsep dasar ${bab.toLowerCase()}.`,
          'Tulis langkah satu per satu supaya mudah dicek.',
          'Cek kembali jawaban dengan cara lain bila sempat.'
        ]
      },
      ...math(0),
      { kind: 'note', text: 'Sudah paham? Lanjut kerjakan Daily Quiz untuk mengukur pemahamanmu.' }
    ]
  }
  // Halaman tengah mengulang pola halaman 2–5.
  const n = ((page - 2) % 4) + 2
  const head = [label, { kind: 'h', text: `${TOPICS[n - 1]}: ${lower}` }, { kind: 'lines', n: 4 }]
  if (n === 5) {
    return [
      ...head,
      ...math(3),
      { kind: 'lines', n: 3 },
      {
        kind: 'list',
        items: [
          'Kerjakan soal 1–5 di buku latihan.',
          'Cocokkan jawaban dengan kunci di halaman terakhir.'
        ]
      },
      { kind: 'note', text: ASK }
    ]
  }
  return [
    ...head,
    ...math(n - 2),
    { kind: 'lines', n: 3 },
    ...math(n - 1),
    { kind: 'note', text: n === 3 ? (TIPS[bab] ?? DEFAULT_TIP) : ASK }
  ]
}
