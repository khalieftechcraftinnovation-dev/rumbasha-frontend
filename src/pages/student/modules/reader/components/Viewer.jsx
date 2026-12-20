import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import { cx, Icon } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  position: relative;
  &.is-full {
    border-radius: 0;
  }
  .viewer-frame {
    border: 0;
    width: 100%;
    height: 72vh;
    min-height: 420px;
    display: block;
    background-color: ${({ theme }) => theme.colors.border2};
    ${up.lg} {
      height: 78vh;
    }
  }
  &.is-full .viewer-frame {
    height: 100vh;
  }
  .viewer-full {
    border: 0;
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    right: 16px;
    bottom: 16px;
    display: grid;
    cursor: pointer;
    position: absolute;
    place-items: center;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: 0 2px 10px rgb(0 0 0 / 0.18);
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .viewer-note {
    padding: 10px 16px;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

/** PDF asli dari backend, ditampilkan oleh penampil bawaan peramban. */
export default function Viewer({ url, title }) {
  const ref = useRef(null)
  const [full, setFull] = useState(false)

  useEffect(() => {
    const change = () => setFull(document.fullscreenElement === ref.current)
    document.addEventListener('fullscreenchange', change)
    return () => document.removeEventListener('fullscreenchange', change)
  }, [])

  const toggle = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else ref.current?.requestFullscreen?.()
  }

  return (
    <Wrapper ref={ref} className={cx(full && 'is-full')}>
      <iframe title={title} src={url} className="viewer-frame" />
      <button
        type="button"
        className="viewer-full"
        onClick={toggle}
        aria-label={full ? 'Keluar layar penuh' : 'Layar penuh'}
      >
        <Icon name={full ? 'minimize' : 'maximize'} />
      </button>
      <p className="viewer-note">PDF tidak tampil di perangkatmu? Pakai tombol Unduh PDF.</p>
    </Wrapper>
  )
}
