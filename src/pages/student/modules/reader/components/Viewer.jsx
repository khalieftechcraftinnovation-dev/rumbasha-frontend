import { useCallback, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { paintFooter, WATERMARK } from '@/shared/student/watermark'
import { cx, Icon } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2]
const ZOOM_100 = ZOOMS.indexOf(1)

const Wrapper = styled.div`
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  position: relative;
  &.is-full {
    border-radius: 0;
    display: flex;
    flex-direction: column;
    height: 100vh;
  }
  .stage {
    padding: 16px;
    display: block;
    overflow: auto;
    height: 72vh;
    min-height: 420px;
    ${up.lg} {
      padding: 24px;
      height: 78vh;
    }
  }
  &.is-full .stage {
    flex: 1 1 0%;
    height: auto;
  }
  .sheet {
    margin: 0 auto;
    position: relative;
    width: max-content;
    background-color: ${({ theme }) => theme.colors.card};
    box-shadow: 0 8px 30px 0 #0e11681f;
  }
  .sheet canvas {
    display: block;
  }
  /* Tanda air: logo di tengah halaman, tidak bisa diklik atau dipilih */
  .mark {
    top: 50%;
    left: 50%;
    position: absolute;
    pointer-events: none;
    user-select: none;
    transform: translate(-50%, -50%) rotate(-${WATERMARK.angle}deg);
    opacity: ${WATERMARK.opacity};
  }
  .state {
    padding: 48px 16px;
    text-align: center;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bar {
    gap: 8px;
    padding: 8px 16px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    position: relative;
    background-color: ${({ theme }) => theme.colors.card};
    border-top: 1px solid ${({ theme }) => theme.colors.border2};
  }
  .bar-spacer {
    flex: 1 1 0%;
  }
  .bar-button {
    border: 0;
    width: 36px;
    height: 36px;
    display: grid;
    cursor: pointer;
    border-radius: 9999px;
    place-items: center;
    background: transparent;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover:not(:disabled) {
        background-color: ${({ theme }) => theme.colors.surface};
        color: ${({ theme }) => theme.colors.primary};
      }
    }
    &:disabled {
      cursor: not-allowed;
      opacity: 0.35;
    }
  }
  .bar-pill {
    border: 0;
    height: 36px;
    padding-inline: 14px;
    display: inline-flex;
    align-items: center;
    border-radius: 9999px;
    font-size: 13px;
    font-weight: 600;
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
    font-variant-numeric: tabular-nums;
  }
  .bar-zoom {
    width: auto;
    gap: 4px;
    padding-inline: 10px;
    font-size: 12px;
    font-weight: 600;
  }
  .topic {
    gap: 6px;
    height: 36px;
    padding-inline: 12px 8px;
    display: inline-flex;
    align-items: center;
    max-width: 260px;
    border-radius: 9999px;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .topic select {
    border: 0;
    outline: 0;
    min-width: 0;
    cursor: pointer;
    appearance: none;
    background: transparent;
    font: inherit;
    font-weight: 600;
    text-overflow: ellipsis;
    color: ${({ theme }) => theme.colors.ink};
  }
  .progress {
    left: 0;
    bottom: 0;
    height: 2px;
    position: absolute;
    transition: width 0.2s;
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
`

/** Daftar isi (outline) PDF -> [{ title, page }] urut halaman; kosong bila PDF tidak punya. */
async function readTopics(doc) {
  const outline = (await doc.getOutline().catch(() => null)) ?? []
  const found = []
  for (const item of outline) {
    try {
      const dest = typeof item.dest === 'string' ? await doc.getDestination(item.dest) : item.dest
      if (!dest) continue
      found.push({ title: item.title, page: (await doc.getPageIndex(dest[0])) + 1 })
    } catch {
      /* tujuan tidak terbaca: lewati */
    }
  }
  return found.sort((a, b) => a.page - b.page)
}

/** PDF asli dari backend, digambar per halaman dengan tanda air logo. */
export default function Viewer({ url, title, startPage = 1 }) {
  const root = useRef(null)
  const stage = useRef(null)
  const canvas = useRef(null)
  const [doc, setDoc] = useState(null)
  const [error, setError] = useState(false)
  const [page, setPage] = useState(1)
  const [zoom, setZoom] = useState(ZOOM_100)
  const [topics, setTopics] = useState([])
  const [width, setWidth] = useState(0)
  const [full, setFull] = useState(false)
  const [mark, setMark] = useState(0)

  // Muat dokumen. pdfjs besar, jadi baru diambil saat modul dibuka.
  useEffect(() => {
    let alive = true
    let loaded
    let port
    setDoc(null)
    setError(false)
    ;(async () => {
      try {
        // Worker lewat ?worker: dikeluarkan sebagai berkas .js biasa, jadi tidak bergantung pada
        // tipe MIME .mjs di nginx
        const [pdfjs, { default: PdfWorker }] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?worker')
        ])
        port = new PdfWorker()
        loaded = await pdfjs.getDocument({ url, worker: new pdfjs.PDFWorker({ port }) }).promise
        if (!alive) return loaded.destroy()
        setDoc(loaded)
        setPage(Math.min(Math.max(1, Number(startPage) || 1), loaded.numPages))
        setTopics(await readTopics(loaded))
      } catch {
        if (alive) setError(true)
      }
    })()
    return () => {
      alive = false
      loaded?.destroy()
      port?.terminate()
    }
  }, [url]) // eslint-disable-line react-hooks/exhaustive-deps

  // Lebar area tampil menentukan ukuran halaman
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const measure = () => setWidth(el.clientWidth - (window.innerWidth >= 992 ? 48 : 32))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [doc, full])

  // Gambar halaman aktif (dibatalkan bila halaman/zoom berganti sebelum selesai)
  useEffect(() => {
    if (!doc || !canvas.current || width <= 0) return
    let task
    let alive = true
    ;(async () => {
      const pdfPage = await doc.getPage(page)
      if (!alive) return
      const base = pdfPage.getViewport({ scale: 1 })
      const scale = (width / base.width) * ZOOMS[zoom]
      const ratio = window.devicePixelRatio || 1
      const view = pdfPage.getViewport({ scale: scale * ratio })
      const el = canvas.current
      el.width = Math.floor(view.width)
      el.height = Math.floor(view.height)
      el.style.width = `${Math.floor(view.width / ratio)}px`
      el.style.height = `${Math.floor(view.height / ratio)}px`
      setMark(Math.floor(view.width / ratio) * WATERMARK.width)
      task = pdfPage.render({ canvasContext: el.getContext('2d'), canvas: el, viewport: view })
      await task.promise
      if (alive) paintFooter(el.getContext('2d'), el.width, el.height, page)
    })().catch(() => {
      /* render dibatalkan oleh halaman berikutnya */
    })
    return () => {
      alive = false
      task?.cancel()
    }
  }, [doc, page, zoom, width])

  useEffect(() => {
    const change = () => setFull(document.fullscreenElement === root.current)
    document.addEventListener('fullscreenchange', change)
    return () => document.removeEventListener('fullscreenchange', change)
  }, [])

  const total = doc?.numPages ?? 0
  const go = useCallback(
    (n) => {
      setPage((p) => Math.min(Math.max(1, n(p)), total || 1))
      stage.current?.scrollTo({ top: 0 })
    },
    [total]
  )
  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else root.current?.requestFullscreen?.()
  }
  const onKey = (e) => {
    if (e.target.tagName === 'SELECT') return
    if (e.key === 'ArrowRight') go((p) => p + 1)
    if (e.key === 'ArrowLeft') go((p) => p - 1)
  }
  const topic = [...topics].reverse().find((t) => t.page <= page)

  return (
    <Wrapper ref={root} className={cx(full && 'is-full')} onKeyDown={onKey}>
      <div ref={stage} className="stage" tabIndex={0} aria-label={`Isi modul ${title}`}>
        {error && (
          <p className="state" role="alert">
            PDF tidak bisa ditampilkan. Pakai tombol Unduh PDF.
          </p>
        )}
        {!error && !doc && <PageLoader compact label="Menyiapkan halaman…" />}
        {doc && (
          <div className="sheet">
            <canvas ref={canvas} role="img" aria-label={`Halaman ${page} dari ${total}`} />
            {mark > 0 && (
              <img src={WATERMARK.src} alt="" width={mark} draggable={false} className="mark" />
            )}
          </div>
        )}
      </div>
      {doc && (
        <div className="bar">
          <button
            type="button"
            className="bar-button"
            disabled={page <= 1}
            onClick={() => go((p) => p - 1)}
            aria-label="Halaman sebelumnya"
          >
            <Icon name="chevron-left" />
          </button>
          <span className="bar-pill" aria-live="polite">
            {page} / {total}
          </span>
          <button
            type="button"
            className="bar-button"
            disabled={page >= total}
            onClick={() => go((p) => p + 1)}
            aria-label="Halaman berikutnya"
          >
            <Icon name="chevron-right" />
          </button>
          {topics.length > 0 && (
            <label className="topic">
              Topik
              <select
                value={topic?.page ?? ''}
                onChange={(e) => go(() => Number(e.target.value))}
                aria-label="Loncat ke topik"
              >
                {!topic && <option value="">Pilih</option>}
                {topics.map((t) => (
                  <option key={`${t.page}-${t.title}`} value={t.page}>
                    {t.title}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" />
            </label>
          )}
          <span className="bar-spacer" />
          <button
            type="button"
            className="bar-button"
            disabled={zoom <= 0}
            onClick={() => setZoom((z) => Math.max(0, z - 1))}
            aria-label="Perkecil"
          >
            <Icon name="zoom-out" />
          </button>
          <button
            type="button"
            className="bar-button bar-zoom"
            disabled={zoom === ZOOM_100}
            onClick={() => setZoom(ZOOM_100)}
            aria-label="Atur ulang zoom ke 100%"
            title="Atur ulang zoom"
          >
            {Math.round(ZOOMS[zoom] * 100)}%
          </button>
          <button
            type="button"
            className="bar-button"
            disabled={zoom >= ZOOMS.length - 1}
            onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))}
            aria-label="Perbesar"
          >
            <Icon name="zoom-in" />
          </button>
          <button
            type="button"
            className="bar-button"
            onClick={toggleFull}
            aria-label={full ? 'Keluar layar penuh' : 'Layar penuh'}
          >
            <Icon name={full ? 'minimize' : 'maximize'} />
          </button>
          <span className="progress" style={{ width: `${(page / total) * 100}%` }} />
        </div>
      )}
    </Wrapper>
  )
}
