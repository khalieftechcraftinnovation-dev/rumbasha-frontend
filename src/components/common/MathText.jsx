import 'katex/dist/katex.min.css'

import katex from 'katex'
import { Fragment, useMemo } from 'react'

// Renderer rumus berbasis KaTeX. Mengenali pembungkus yang umum dipakai ChatGPT:
//   $...$   \( ... \)   → inline
//   $$...$$ \[ ... \]   → display (blok)
// Sintaks lama dari situs asli (\f{a}{b}, \bar{..}) dikonversi dulu ke LaTeX standar
// supaya soal lama tetap tampil benar. Rumus yang tidak valid ditampilkan sebagai teks
// merah (throwOnError: false), tidak membuat halaman error.
const TOKEN = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\\\$|\$([^$]+?)\$/g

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

function parse(text) {
  const parts = []
  let last = 0
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) })
    if (m[0] === '\\$') {
      parts.push({ type: 'text', value: '$' })
    } else {
      const display = m[1] !== undefined || m[2] !== undefined
      parts.push({ type: 'math', display, value: (m[1] ?? m[2] ?? m[3] ?? m[4]).trim() })
    }
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) })
  return parts
}

export default function MathText({ text, className }) {
  const parts = useMemo(() => parse(String(text ?? '')), [text])
  return (
    <span className={className ? `math-text ${className}` : 'math-text'}>
      {parts.map((p, i) =>
        p.type === 'math' ? (
          <span
            key={i}
            className={p.display ? 'math math-display' : 'math'}
            dangerouslySetInnerHTML={{ __html: toHtml(p.value, p.display) }}
          />
        ) : (
          <Fragment key={i}>{p.value}</Fragment>
        )
      )}
    </span>
  )
}
