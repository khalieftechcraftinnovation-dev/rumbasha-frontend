// "Unduh PDF": situs asli membuat PDF di server. Di sini dokumen disusun di browser lalu
// dibuka di dialog cetak, sehingga bisa disimpan sebagai PDF.
import { pdfBlocks } from './pdf'

const escape = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]
  )

/** Rumus ditulis sebagai teks biasa: pecahan a/b, akar √(...). */
const plain = (text) =>
  String(text)
    .replace(/\$/g, '')
    .replace(/\\f\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\bar\{([^{}]*)\}/g, '$1̄')
    .replace(/\^\{?(\w+)\}?/g, '^$1')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\pi/g, 'π')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\pm/g, '±')
    .replace(/\\%/g, '%')

function printHtml(title, body) {
  const frame = document.createElement('iframe')
  frame.setAttribute('aria-hidden', 'true')
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'
  frame.srcdoc = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${escape(title)}</title><style>
    body{font:14px/1.6 system-ui,sans-serif;color:#0e1168;margin:32px}
    section{page-break-after:always}section:last-child{page-break-after:auto}
    h1{font-size:20px}h2{font-size:17px}small{color:#6b6e94;letter-spacing:.08em}
    .math{text-align:center;font:20px 'Times New Roman',serif}.note{background:#f5f6fb;padding:10px 12px;border-radius:10px}
    table{border-collapse:collapse;width:100%}td,th{border:1px solid #e3e5f0;padding:6px 8px;text-align:left}
  </style></head><body>${body}</body></html>`
  frame.onload = () => {
    frame.contentWindow.focus()
    frame.contentWindow.print()
    setTimeout(() => frame.remove(), 60000)
  }
  document.body.appendChild(frame)
}

const block = (b) => {
  if (b.kind === 'label') return `<small>${escape(b.text)}</small>`
  if (b.kind === 'h') return `<h2>${escape(b.text)}</h2>`
  if (b.kind === 'p') return `<p>${escape(plain(b.text))}</p>`
  if (b.kind === 'math') return `<p class="math">${escape(plain(b.text))}</p>`
  if (b.kind === 'note') return `<p class="note">${escape(b.text)}</p>`
  if (b.kind === 'list')
    return `<ul>${b.items.map((i) => `<li>${escape(plain(i))}</li>`).join('')}</ul>`
  return ''
}

export function printMaterial(m) {
  const pages = [...new Set([1, 2, 3, 4, 5, m.pages].filter((n) => n <= m.pages))]
  printHtml(
    m.title,
    pages
      .map(
        (n) =>
          `<section>${pdfBlocks(m, n).map(block).join('')}<p><small>Rumbasha Learning Center · ${n} / ${m.pages}</small></p></section>`
      )
      .join('')
  )
}

export function printHistory(title, rows) {
  printHtml(
    title,
    `<h1>${escape(title)}</h1><table><tr><th>Tanggal</th><th>Kegiatan</th><th>Keterangan</th><th>Poin</th></tr>${rows
      .map(
        (r) =>
          `<tr><td>${escape(r.date)}</td><td>${escape(r.title)}</td><td>${escape(r.note)}</td><td>${r.points || ''}</td></tr>`
      )
      .join('')}</table>`
  )
}
