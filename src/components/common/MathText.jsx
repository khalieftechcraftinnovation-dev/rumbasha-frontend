import 'katex/dist/katex.min.css'

import katex from 'katex'
import { Fragment, useMemo } from 'react'

import { parseRich, toLines } from '@/utils/richText'

// Renderer teks soal: rumus (KaTeX) dan format <b>/<i>/<u>. Mengenali pembungkus yang umum dipakai ChatGPT:
//   $...$   \( ... \)   → inline
//   $$...$$ \[ ... \]   → display (blok)
// Sintaks lama dari situs asli (\f{a}{b}, \bar{..}) dikonversi dulu ke LaTeX standar
// supaya soal lama tetap tampil benar. Rumus yang tidak valid ditampilkan sebagai teks
// merah (throwOnError: false), tidak membuat halaman error.
const CACHE = new Map()
const CACHE_LIMIT = 500

function normalize(src) {
  return src.replace(/\\f(?=\{)/g, '\\frac').replace(/\\bar(?=\{)/g, '\\overline')
}

function toHtml(src, displayMode) {
  const key = `${displayMode ? 'D' : 'I'}${src}`
  const hit = CACHE.get(key)
  if (hit !== undefined) return hit
  const html = katex.renderToString(normalize(src), {
    displayMode,
    throwOnError: false,
    strict: 'ignore',
    trust: false
  })
  if (CACHE.size >= CACHE_LIMIT) CACHE.delete(CACHE.keys().next().value)
  CACHE.set(key, html)
  return html
}

function renderParts(parts) {
  return parts.map((p, i) => {
    const node =
      p.type === 'math' ? (
        <span
          className={p.display ? 'math math-display' : 'math'}
          dangerouslySetInnerHTML={{ __html: toHtml(p.value, p.display) }}
        />
      ) : (
        p.value
      )
    // <b>/<i>/<u> hasil parseRich dibungkus sebagai elemen React
    const marked = p.marks.reduceRight((inner, Tag) => <Tag>{inner}</Tag>, node)
    return <Fragment key={i}>{marked}</Fragment>
  })
}

export default function MathText({ text, className }) {
  const { parts, lines } = useMemo(() => {
    const parts = parseRich(text)
    const lines = toLines(parts)
    // Baris baru dipisah jadi blok hanya bila ada yang perataannya diatur
    return { parts, lines: lines.some((l) => l.align) ? lines : null }
  }, [text])
  const classes = ['math-text', lines && 'is-aligned', className].filter(Boolean).join(' ')
  return (
    <span className={classes}>
      {lines
        ? lines.map((line, i) => (
            <span key={i} className={line.align ? `math-line is-${line.align}` : 'math-line'}>
              {line.length ? renderParts(line) : <br />}
            </span>
          ))
        : renderParts(parts)}
    </span>
  )
}
