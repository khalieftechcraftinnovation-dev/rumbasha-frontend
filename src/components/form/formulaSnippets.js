// Daftar rumus yang bisa disisipkan lewat tombol di FormulaInput. `tpl` adalah teks LaTeX (KaTeX);
// ▮ menandai tempat kursor, dan teks yang sedang diblok masuk ke tempat itu.
export const MARK = '▮'

export const QUICK = [
  { name: 'Pecahan', tpl: `\\frac{${MARK}}{}`, show: '\\frac{a}{b}' },
  { name: 'Pangkat', tpl: `x^{${MARK}}`, show: 'x^{2}' },
  { name: 'Akar', tpl: `\\sqrt{${MARK}}`, show: '\\sqrt{x}' },
  { name: 'Pi', tpl: '\\pi ', show: '\\pi' },
  { name: 'Kali', tpl: '\\times ', show: '\\times' },
  { name: 'Bagi', tpl: '\\div ', show: '\\div' }
]

export const GROUPS = [
  {
    title: 'Dasar',
    items: [
      ...QUICK.slice(0, 3),
      { name: 'Subskrip', tpl: `x_{${MARK}}`, show: 'x_{n}' },
      { name: 'Akar pangkat n', tpl: `\\sqrt[n]{${MARK}}`, show: '\\sqrt[n]{x}' },
      { name: 'Pecahan campuran', tpl: `1\\frac{${MARK}}{}`, show: '1\\frac{a}{b}' },
      { name: 'Persen', tpl: '\\%', show: '\\%' },
      { name: 'Teks / satuan', tpl: `\\text{${MARK}}`, show: '\\text{cm}' }
    ]
  },
  {
    title: 'Operasi',
    items: [
      ...QUICK.slice(4),
      { name: 'Plus minus', tpl: '\\pm ', show: '\\pm' },
      { name: 'Titik kali', tpl: '\\cdot ', show: '\\cdot' },
      { name: 'Tidak sama dengan', tpl: '\\neq ', show: '\\neq' },
      { name: 'Hampir sama dengan', tpl: '\\approx ', show: '\\approx' },
      { name: 'Kurang dari atau sama dengan', tpl: '\\le ', show: '\\le' },
      { name: 'Lebih dari atau sama dengan', tpl: '\\ge ', show: '\\ge' },
      { name: 'Titik-titik', tpl: '\\dots', show: '\\dots' },
      { name: 'Maka', tpl: '\\Rightarrow ', show: '\\Rightarrow' }
    ]
  },
  {
    title: 'Geometri',
    items: [
      { name: 'Pi', tpl: '\\pi ', show: '\\pi' },
      { name: 'Derajat', tpl: '^\\circ', show: '^\\circ' },
      { name: 'Sudut', tpl: '\\angle ', show: '\\angle' },
      { name: 'Segitiga', tpl: '\\triangle ', show: '\\triangle' },
      { name: 'Tegak lurus', tpl: '\\perp ', show: '\\perp' },
      { name: 'Sejajar', tpl: '\\parallel ', show: '\\parallel' },
      { name: 'Garis atas (ruas garis)', tpl: `\\overline{${MARK}}`, show: '\\overline{AB}' },
      { name: 'Vektor', tpl: `\\vec{${MARK}}`, show: '\\vec{v}' }
    ]
  },
  {
    title: 'Aljabar dan fungsi',
    items: [
      { name: 'Sigma (jumlah)', tpl: `\\sum_{i=1}^{n} ${MARK}`, show: '\\sum' },
      { name: 'Tak hingga', tpl: '\\infty ', show: '\\infty' },
      { name: 'Logaritma', tpl: `\\log_{${MARK}}`, show: '\\log_{a}' },
      { name: 'Sinus', tpl: '\\sin ', show: '\\sin' },
      { name: 'Cosinus', tpl: '\\cos ', show: '\\cos' },
      { name: 'Tangen', tpl: '\\tan ', show: '\\tan' },
      { name: 'Limit', tpl: `\\lim_{x \\to ${MARK}}`, show: '\\lim' },
      { name: 'Integral', tpl: `\\int_{}^{} ${MARK}\\,dx`, show: '\\int' },
      {
        name: 'Matriks 2×2',
        tpl: `\\begin{pmatrix} ${MARK} & \\\\ & \\end{pmatrix}`,
        show: '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}'
      },
      {
        name: 'Sistem persamaan',
        tpl: `\\begin{cases} ${MARK} \\\\ \\end{cases}`,
        show: '\\begin{cases}x+y\\\\x-y\\end{cases}'
      }
    ]
  },
  {
    title: 'Huruf Yunani',
    items: [
      ['alpha', 'α'],
      ['beta', 'β'],
      ['gamma', 'γ'],
      ['delta', 'δ'],
      ['theta', 'θ'],
      ['lambda', 'λ'],
      ['mu', 'μ'],
      ['sigma', 'σ'],
      ['omega', 'ω'],
      ['Delta', 'Δ'],
      ['Sigma', 'Σ'],
      ['Omega', 'Ω']
    ].map(([cmd, ch]) => ({ name: `Huruf ${ch}`, tpl: `\\${cmd} `, show: `\\${cmd}` }))
  }
]

// Apakah posisi kursor ada di dalam $ ... $ (\$ dihitung sebagai tanda dolar biasa)
export function insideMath(before) {
  let open = false
  for (let i = 0; i < before.length; i++) {
    if (before[i] === '\\') i++
    else if (before[i] === '$') open = !open
  }
  return open
}

/**
 * Sisipkan `tpl` di antara posisi start..end. Di luar $ ... $ rumus dibungkus $ otomatis, kecuali
 * `raw` (kolom yang isinya memang rumus saja). Mengembalikan teks baru dan rentang yang diblok.
 */
export function insertSnippet({ value, start, end, tpl, raw = false }) {
  const at = tpl.indexOf(MARK)
  // Tanpa tempat isian, rumus disisipkan setelah blok (teks yang diblok tidak dibuang)
  const from = at < 0 ? end : start
  const selected = at < 0 ? '' : value.slice(start, end)
  const before = value.slice(0, from)
  const wrap = raw || insideMath(before) ? '' : '$'
  const body = at < 0 ? tpl : tpl.replace(MARK, selected)
  const caret = from + wrap.length + (at < 0 ? body.length : at)
  return {
    value: before + wrap + body + wrap + value.slice(end),
    from: caret,
    to: at < 0 ? caret : caret + selected.length
  }
}
