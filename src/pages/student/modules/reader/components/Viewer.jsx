import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import { openPage } from '@/shared/student/actions'
import { pageOfTopic, topicOf, TOPICS } from '@/shared/student/pdf'
import { cx, Icon, MenuSelect } from '@/shared/ui'
import { transition, transitionTransform } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import Sheet from './Sheet'

// Saat layar penuh, menu harus berada di dalam elemen fullscreen agar terlihat
const inViewer = () => document.fullscreenElement ?? document.body

const Wrapper = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  position: relative;
  &.is-full {
    display: flex;
    flex-direction: column;
    overflow: auto;
  }
  &.is-inline {
    margin-inline: calc(16px * -1);
    ${up.sm} {
      margin-inline: calc(24px * -1);
    }
    ${up.lg} {
      border-radius: 24px;
      margin-inline: 0;
    }
  }
  .viewer-stage {
    padding-inline: 8px;
    padding-top: 12px;
    overflow: auto;
    ${up.sm} {
      padding-inline: 16px;
      padding-top: 16px;
    }
  }
  .viewer-stage.is-full {
    flex: 1 1 0%;
  }
  .viewer-paper {
    padding: 24px;
    border-radius: 6px;
    margin-inline: auto;
    max-width: 900px;
    width: 100%;
    display: flex;
    aspect-ratio: 1/1.414;
    background-color: #ffffff;
    flex-direction: column;
    transform-origin: top;
    ${transitionTransform};
    box-shadow: 0 6px 24px rgb(14 17 104/0.08);
    ${up.sm} {
      padding: 40px;
    }
  }
  .viewer-bar {
    padding-inline: 8px;
    padding-block: 8px;
    margin-top: 12px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    background-color: color-mix(in oklab, #ffffff 95%, transparent);
    z-index: 10;
    ${up.sm} {
      padding-inline: 16px;
    }
    ${up.lg} {
      border-bottom-left-radius: 24px;
      border-bottom-right-radius: 24px;
    }
  }
  .viewer-bar.is-docked {
    bottom: 72px;
    position: sticky;
    ${up.lg} {
      bottom: 0;
    }
  }
  .viewer-controls {
    gap: 4px;
    margin-inline: auto;
    max-width: 900px;
    display: flex;
    align-items: center;
    ${up.sm} {
      gap: 8px;
    }
  }
  .viewer-round {
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${transition};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.primarySoft};
      }
    }
    &:disabled {
      opacity: 0.35;
    }
  }
  .viewer-icon {
    width: 20px;
    height: 20px;
  }
  .viewer-pager {
    border-radius: 9999px;
    gap: 4px;
    padding-inline: 12px;
    height: 40px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.surface};
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .viewer-select {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .viewer-total {
    color: ${({ theme }) => theme.colors.subtle};
  }
  .viewer-topic {
    border-radius: 9999px;
    gap: 6px;
    padding-inline: 12px;
    margin-left: 4px;
    min-width: 0;
    display: none;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    align-items: center;
    color: ${({ theme }) => theme.colors.primary};
    ${up.sm} {
      display: flex;
    }
  }
  .viewer-topic-label {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .viewer-topic-select {
    height: 40px;
    min-width: 0;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .viewer-tools {
    gap: 4px;
    margin-left: auto;
    display: flex;
    align-items: center;
  }
  .viewer-track {
    border-radius: 9999px;
    margin-inline: auto;
    margin-top: 6px;
    height: 4px;
    max-width: 900px;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .viewer-track-fill {
    border-radius: 9999px;
    height: 4px;
    background-color: ${({ theme }) => theme.colors.primary};
    transition-property: width;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 0.15s;
  }
`

export default function Viewer({ material }) {
  const [params, setParams] = useSearchParams()
  const pages = material.pages
  const wanted = Number(params.get('hal')) || material.page || 1
  const page = Math.min(Math.max(1, wanted), pages)
  const [zoom, setZoom] = useState(1)
  const [full, setFull] = useState(false)
  const ref = useRef(null)
  const go = (n) =>
    setParams(
      { hal: String(Math.min(Math.max(1, n), pages)) },
      { replace: true, preventScrollReset: true }
    )
  const goRef = useRef(go)
  goRef.current = go
  const materialRef = useRef(material)
  materialRef.current = material

  // Simpan progres setelah halaman dilihat sebentar.
  useEffect(() => {
    const timer = setTimeout(() => openPage(materialRef.current, page), 400)
    return () => clearTimeout(timer)
  }, [material.id, page])

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') goRef.current(page + 1)
      if (e.key === 'ArrowLeft') goRef.current(page - 1)
    }
    const change = () => setFull(Boolean(document.fullscreenElement))
    window.addEventListener('keydown', key)
    document.addEventListener('fullscreenchange', change)
    return () => {
      window.removeEventListener('keydown', key)
      document.removeEventListener('fullscreenchange', change)
    }
  }, [page])

  return (
    <Wrapper ref={ref} className={cx(full ? 'is-full' : 'is-inline')}>
      <div className={cx('viewer-stage', full && 'is-full')}>
        <div
          className="viewer-paper"
          style={{
            transform: `scale(${zoom})`,
            marginBottom: zoom > 1 ? `${(zoom - 1) * 141}%` : 0
          }}
        >
          <Sheet material={material} page={page} />
        </div>
      </div>
      <div className={cx('viewer-bar', !full && 'is-docked')}>
        <div className="viewer-controls">
          <button
            type="button"
            className="viewer-round"
            onClick={() => go(page - 1)}
            disabled={page <= 1}
            aria-label="Halaman sebelumnya"
          >
            <Icon name="chevron-left" className="viewer-icon" />
          </button>
          <div className="viewer-pager">
            <MenuSelect
              value={page}
              options={Array.from({ length: pages }, (_, i) => ({ value: i + 1, label: i + 1 }))}
              onChange={go}
              getPopupContainer={inViewer}
              aria-label="Halaman"
              className="viewer-select"
            >
              {page}
            </MenuSelect>
            <span className="viewer-total">/ {pages}</span>
          </div>
          <button
            type="button"
            className="viewer-round"
            onClick={() => go(page + 1)}
            disabled={page >= pages}
            aria-label="Halaman berikutnya"
          >
            <Icon name="chevron-right" className="viewer-icon" />
          </button>
          <div className="viewer-topic">
            <span className="viewer-topic-label">Topik</span>
            <MenuSelect
              value={topicOf(page, pages)}
              options={TOPICS.map((t) => ({ value: t, label: t }))}
              onChange={(t) => go(pageOfTopic(t, pages))}
              getPopupContainer={inViewer}
              aria-label="Topik"
              className="viewer-topic-select"
            >
              {topicOf(page, pages)}
            </MenuSelect>
          </div>
          <div className="viewer-tools">
            <button
              type="button"
              className="viewer-round"
              onClick={() => setZoom((z) => (z >= 1.5 ? 1 : z + 0.25))}
              aria-label="Perbesar"
            >
              <Icon name={zoom >= 1.5 ? 'zoom-out' : 'zoom-in'} className="viewer-icon" />
            </button>
            <button
              type="button"
              className="viewer-round"
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : ref.current?.requestFullscreen()
              }
              aria-label="Layar penuh"
            >
              <Icon name={full ? 'minimize' : 'maximize'} className="viewer-icon" />
            </button>
          </div>
        </div>
        <div className="viewer-track">
          <div className="viewer-track-fill" style={{ width: `${(page / pages) * 100}%` }} />
        </div>
      </div>
    </Wrapper>
  )
}
