// Format teks soal yang disimpan: teks biasa + rumus ($…$, $$…$$, \(…\), \[…\]) + tag <b> <i> <u>.
// Tag dikenali sendiri (bukan HTML bebas), jadi teks soal tidak pernah dirender sebagai HTML.
// Dipakai MathText (tampilan) dan RichTextInput (editor), supaya keduanya membaca string yang sama.
const TOKEN =
  /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\\\$|\$([^$]+?)\$|<(\/?)([biu])>/g

export const MARKS = ['b', 'i', 'u']

// Perataan ditulis di awal baris, mis. "<justify>Teks…"; tanpa tanda berarti rata kiri
const ALIGN = /^<(center|right|justify)>/

/** String -> segmen berurutan: { type: 'text' | 'math', value, display?, marks: ['b', ...] } */
export function parseRich(input) {
  const text = String(input ?? '')
  // Tag tanpa pasangan dianggap teks biasa
  const paired = MARKS.filter((m) => text.includes(`<${m}>`) && text.includes(`</${m}>`))
  const on = new Set()
  const segments = []
  const marks = () => MARKS.filter((m) => on.has(m))
  const push = (value) => {
    if (!value) return
    const prev = segments[segments.length - 1]
    if (prev?.type === 'text' && prev.marks.join() === marks().join()) prev.value += value
    else segments.push({ type: 'text', value, marks: marks() })
  }
  let last = 0
  for (const m of text.matchAll(TOKEN)) {
    push(text.slice(last, m.index))
    last = m.index + m[0].length
    const [raw, dollars, bracket, paren, dollar, closing, tag] = m
    if (tag) {
      if (!paired.includes(tag)) push(raw)
      else if (closing) on.delete(tag)
      else on.add(tag)
    } else if (raw === '\\$') push('$')
    else {
      const display = dollars !== undefined || bracket !== undefined
      const value = (dollars ?? bracket ?? paren ?? dollar).trim()
      segments.push({ type: 'math', display, value, marks: marks() })
    }
  }
  push(text.slice(last))
  return segments
}

/**
 * Baris-baris segmen -> string. Tag ditutup di akhir tiap baris karena pembahasan dipecah per baris
 * di layar siswa.
 */
export function serializeRich(lines) {
  return lines
    .map((line) => {
      let out = line.align ? `<${line.align}>` : ''
      let open = []
      const closeFrom = (n) => {
        while (open.length > n) out += `</${open.pop()}>`
      }
      for (const seg of line) {
        const next = MARKS.filter((m) => seg.marks?.includes(m))
        let same = 0
        while (same < open.length && next.includes(open[same])) same++
        closeFrom(same)
        next
          .filter((m) => !open.includes(m))
          .forEach((m) => {
            out += `<${m}>`
            open.push(m)
          })
        if (seg.type === 'math') {
          const d = seg.display ? '$$' : '$'
          out += `${d}${seg.value}${d}`
        } else out += seg.value.replace(/\$/g, '\\$')
      }
      closeFrom(0)
      return out
    })
    .join('\n')
}

/** Segmen dipecah per baris (kebalikan serializeRich). Tiap baris bisa punya `align`. */
export function toLines(segments) {
  const lines = [[]]
  for (const seg of segments) {
    if (seg.type === 'math') lines[lines.length - 1].push(seg)
    else
      seg.value.split(/\r?\n/).forEach((value, i) => {
        if (i) lines.push([])
        if (value) lines[lines.length - 1].push({ ...seg, value })
      })
  }
  for (const line of lines) {
    const first = line[0]
    const found = first?.type === 'text' && first.value.match(ALIGN)
    if (!found) continue
    line.align = found[1]
    const value = first.value.slice(found[0].length)
    if (value) line[0] = { ...first, value }
    else line.shift()
  }
  return lines
}

/** Teks polos untuk judul/ringkasan: tag format dan perataan dibuang. */
export const stripMarks = (text) =>
  String(text ?? '').replace(/<\/?[biu]>|^<(center|right|justify)>/gm, '')
