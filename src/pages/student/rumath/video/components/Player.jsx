import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { saveVideoProgress } from '@/shared/student/actions'
import { clock, STATIC } from '@/shared/student/data'
import { Icon, Rumbi } from '@/shared/ui'
import { cx } from '@/shared/ui'
import { up } from '@/styles/theme'

const Wrapper = styled.div`
  border-radius: 20px;
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: #e9ecff;
  overflow: hidden;
  position: relative;
  ${up.lg} {
    border-radius: 24px;
  }
  .board {
    border-radius: 12px;
    gap: 4px;
    padding-inline: 6%;
    height: 70%;
    width: 52%;
    left: 7%;
    top: 10%;
    display: flex;
    font-size: clamp(18px, 4vw, 40px);
    border-width: 6px;
    border-color: #b07a4a;
    position: absolute;
    background-color: #2f5d4a;
    flex-direction: column;
    font-family: 'Times New Roman', Times, 'Liberation Serif', serif;
    align-items: flex-end;
    justify-content: center;
    color: #ffffff;
    box-shadow:
      0 10px 15px -3px rgb(0 0 0 / 0.1),
      0 4px 6px -4px rgb(0 0 0 / 0.1);
  }
  .board-line.is-sum {
    padding-top: 4px;
    border-top-width: 2px;
    border-color: color-mix(in oklab, #ffffff 80%, transparent);
    color: #ffd479;
  }
  .player-rumbi {
    height: 82%;
    bottom: 0;
    right: 6%;
    position: absolute;
  }
  .player-cover {
    inset: 0;
    display: grid;
    position: absolute;
    place-items: center;
  }
  .player-button {
    border-radius: 9999px;
    width: 64px;
    height: 64px;
    display: grid;
    background-color: color-mix(in oklab, #ffffff 90%, transparent);
    place-items: center;
    color: ${({ theme }) => theme.colors.primary};
    box-shadow:
      0 10px 15px -3px rgb(0 0 0 / 0.1),
      0 4px 6px -4px rgb(0 0 0 / 0.1);
  }
  .player-play {
    margin-left: 4px;
    width: 28px;
    height: 28px;
    fill: currentColor;
  }
  .controls {
    gap: 12px;
    padding-inline: 16px;
    padding-bottom: 12px;
    padding-top: 32px;
    inset-inline: 0;
    bottom: 0;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    position: absolute;
    font-weight: 600;
    align-items: center;
    font-variant-numeric: tabular-nums;
    color: #ffffff;
    background-image: linear-gradient(
      to top in oklab,
      color-mix(in oklab, #000000 45%, transparent),
      transparent
    );
  }
  .control-icon {
    width: 16px;
    height: 16px;
    fill: currentColor;
  }
  .seek {
    border-radius: 9999px;
    height: 4px;
    accent-color: #fff;
    appearance: none;
    background-color: color-mix(in oklab, #ffffff 40%, transparent);
    cursor: pointer;
    flex: 1 1 0%;
  }
  .full-icon {
    width: 16px;
    height: 16px;
  }
`

/** Pratinjau video: papan tulis yang terisi sesuai posisi (sama seperti mode preview aslinya). */
export default function Player({ video }) {
  const board = STATIC.videoBoards[video.id] ?? []
  const total = video.total
  const [seconds, setSeconds] = useState(() => Math.min(video.seconds, total))
  const [playing, setPlaying] = useState(false)
  const ref = useRef(null)
  const saved = useRef(video.seconds)
  const running = playing && seconds < total

  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => setSeconds((s) => Math.min(total, s + 1)), 1000)
    return () => clearInterval(timer)
  }, [running, total])

  useEffect(() => {
    const done = seconds >= total
    if ((done && saved.current < total) || Math.abs(seconds - saved.current) >= 10) {
      saved.current = seconds
      saveVideoProgress(video.id, seconds, done)
    }
  }, [seconds, total, video.id])

  const toggle = () => {
    if (running) saveVideoProgress(video.id, seconds, seconds >= total)
    if (!running && seconds >= total) setSeconds(0)
    setPlaying(!running)
  }
  const shown = Math.min(board.length, 1 + Math.floor((seconds / total) * board.length * 1.5))

  return (
    <Wrapper ref={ref}>
      <div className="board">
        {board.slice(0, shown).map((line, i) => (
          <p key={i} className={cx('board-line', i === board.length - 1 && 'is-sum')}>
            <MathText text={line} />
          </p>
        ))}
      </div>
      <Rumbi pose="tunjuk" className="player-rumbi" />
      <button
        type="button"
        onClick={toggle}
        aria-label={running ? 'Jeda' : 'Putar'}
        className="player-cover"
      >
        {!running && (
          <span className="player-button">
            <Icon name="play" className="player-play" />
          </span>
        )}
      </button>
      <div className="controls">
        <button type="button" onClick={toggle} aria-label={running ? 'Jeda' : 'Putar'}>
          <Icon name={running ? 'pause' : 'play'} className="control-icon" />
        </button>
        <span>{clock(seconds)}</span>
        <input
          type="range"
          min={0}
          max={total}
          value={seconds}
          onChange={(e) => setSeconds(Number(e.target.value))}
          aria-label="Posisi video"
          className="seek"
        />
        <span>{clock(total)}</span>
        <button
          type="button"
          aria-label="Layar penuh"
          onClick={() =>
            document.fullscreenElement
              ? document.exitFullscreen()
              : ref.current?.requestFullscreen()
          }
        >
          <Icon name="maximize" className="full-icon" />
        </button>
      </div>
    </Wrapper>
  )
}
