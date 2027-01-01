import 'katex/dist/katex.min.css'

import katex from 'katex'
import { Fragment, useMemo } from 'react'

import { parseRich } from '@/utils/richText'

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

export default function MathText({ text, className }) {
  const parts = useMemo(() => parseRich(text), [text])
  return (
    <span className={className ? `math-text ${className}` : 'math-text'}>
      {parts.map((p, i) => {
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
      })}
    </span>
  )
}
