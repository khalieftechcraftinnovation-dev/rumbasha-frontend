import { Fragment } from 'react'

// Renderer rumus sederhana dari situs asli: teks di antara $...$ dirender sebagai .math
// Mendukung \f{a}{b} (pecahan), \bar{..}, \sqrt{..}, ^ (sup), _ (sub), dan simbol umum.
const SYMBOLS = {
  '\\times': '×',
  '\\div': '÷',
  '\\pi': 'π',
  '\\Sigma': 'Σ',
  '\\%': '%',
  '\\cdot': '·',
  '\\le': '≤',
  '\\ge': '≥',
  '\\pm': '±',
  '\\Rightarrow': '⇒'
}

function readGroup(src, i) {
  if (src[i] !== '{') return [src[i] ?? '', i + 1]
  let depth = 0
  for (let j = i; j < src.length; j++) {
    if (src[j] === '{') depth++
    else if (src[j] === '}' && --depth === 0) return [src.slice(i + 1, j), j + 1]
  }
  return [src.slice(i + 1), src.length]
}

function renderMath(src, prefix = 'm') {
  const out = []
  let buf = ''
  let i = 0
  const flush = () => {
    if (!buf) return
    const base = `${prefix}-${out.length}-`
    buf
      .split(/([A-Za-z]+)/)
      .filter(Boolean)
      .forEach((part, k) =>
        out.push(
          /^[A-Za-z]+$/.test(part) ? (
            <i key={`${base}${k}`}>{part}</i>
          ) : (
            <Fragment key={`${base}${k}`}>{part}</Fragment>
          )
        )
      )
    buf = ''
  }

  while (i < src.length) {
    if (src.startsWith('\\f{', i)) {
      flush()
      const [num, a] = readGroup(src, i + 2)
      const [den, b] = readGroup(src, a)
      out.push(
        <span key={`${prefix}f${i}`} className="frac">
          <span>{renderMath(num, `${prefix}a${i}`)}</span>
          <span>{renderMath(den, `${prefix}b${i}`)}</span>
        </span>
      )
      i = b
      continue
    }
    if (src.startsWith('\\bar{', i)) {
      flush()
      const [inner, a] = readGroup(src, i + 4)
      out.push(
        <span key={`${prefix}o${i}`} className="sqrt">
          {renderMath(inner, `${prefix}v${i}`)}
        </span>
      )
      i = a
      continue
    }
    if (src.startsWith('\\sqrt{', i)) {
      flush()
      const [inner, a] = readGroup(src, i + 5)
      out.push(
        <Fragment key={`${prefix}r${i}`}>
          √<span className="sqrt">{renderMath(inner, `${prefix}s${i}`)}</span>
        </Fragment>
      )
      i = a
      continue
    }
    const sym = Object.keys(SYMBOLS).find((s) => src.startsWith(s, i))
    if (sym) {
      buf += SYMBOLS[sym]
      i += sym.length
      continue
    }
    if (src[i] === '^' || src[i] === '_') {
      flush()
      const [inner, a] = readGroup(src, i + 1)
      const Tag = src[i] === '^' ? 'sup' : 'sub'
      out.push(<Tag key={`${prefix}p${i}`}>{renderMath(inner, `${prefix}q${i}`)}</Tag>)
      i = a
      continue
    }
    buf += src[i] === '-' ? '−' : src[i]
    i++
  }
  flush()
  return out
}

export default function MathText({ text, className }) {
  const parts = text.split('$')
  return (
    <span className={className}>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="math">
            {renderMath(part, `p${i}`)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </span>
  )
}
