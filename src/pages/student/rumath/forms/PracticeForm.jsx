import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import RumathWork from '@/shared/components/RumathWork'
import { useDb } from '@/shared/store'
import { startRumath } from '@/shared/student/actions'
import { clock } from '@/shared/student/data'
import {
  LEVELS,
  OPERATIONS,
  RUMATH_COST,
  RUMATH_COUNT,
  rumathLayout
} from '@/shared/student/rumath'
import { VideoThumb } from '@/shared/student/ui'
import { Button, cx, Dialog, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const StepNumber = styled.span`
  border-radius: 9999px;
  margin-right: 8px;
  width: 20px;
  height: 20px;
  display: inline-grid;
  font-size: 11px;
  background-color: ${({ theme }) => theme.colors.inkSurface};
  place-items: center;
  color: #ffffff;
`

const Wrapper = styled.div`
  .pick-title {
    margin-bottom: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .operations {
    gap: 8px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    ${up.sm} {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }
  .operation {
    padding: 12px;
    border-radius: 16px;
    min-height: 76px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    text-align: left;
    ${transition};
  }
  .operation.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .operation.is-off {
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .operation-symbol {
    font-size: 20px;
    line-height: 1;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1;
  }
  .operation-name {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .operation-dot {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
    right: 12px;
    top: 12px;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
  .steps {
    gap: 20px;
    margin-top: 20px;
    display: grid;
  }
  .step-title {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .step-video {
    padding: 4px;
    border-radius: 16px;
    gap: 16px;
    margin-top: 8px;
    display: flex;
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .step-thumb {
    height: 72px;
    width: 124px;
    flex-shrink: 0;
  }
  .step-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .step-name {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .step-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .step-state {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
  .step-state.is-done {
    color: ${({ theme }) => theme.colors.success};
  }
  .step-state.is-next {
    color: ${({ theme }) => theme.colors.primary};
  }
  .step-missing {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .level-title {
    margin-bottom: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .levels {
    gap: 8px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .level {
    padding: 12px;
    border-radius: 16px;
    position: relative;
    text-align: left;
    ${transition};
  }
  .level.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .level.is-off {
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .level-name {
    display: block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .level-range {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .level-dot {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
    right: 12px;
    top: 12px;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
  .error {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    margin-top: 16px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .generate {
    margin-top: 20px;
    width: 100%;
  }
  .cost {
    margin-top: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .guide-kicker {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .guide-title {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .guide-text {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.625;
    color: ${({ theme }) => theme.colors.ink2};
    line-height: 1.625;
  }
  .guide-demo {
    border-radius: 16px;
    padding-block: 16px;
    margin-top: 16px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.surface};
    justify-content: center;
  }
  .story {
    padding-inline: 16px;
    width: 100%;
  }
  .story-text {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink};
  }
  .story-answer {
    border-radius: 12px;
    padding-inline: 16px;
    margin-top: 12px;
    height: 40px;
    display: inline-flex;
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .tips {
    gap: 8px;
    margin-top: 16px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .tip {
    gap: 10px;
    display: flex;
    align-items: center;
  }
  .tip-ok {
    border-radius: 6px;
    width: 28px;
    height: 28px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .tip-bad {
    border-radius: 6px;
    width: 28px;
    height: 28px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.destructive};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    font-weight: 600;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .guide-warn {
    margin-top: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructive};
  }
  .guide-start {
    margin-top: 20px;
    width: 100%;
  }
  .guide-cancel {
    margin-top: 8px;
    width: 100%;
  }
`

const GUIDES = {
  Penjumlahan: {
    text: 'Susun dua angka ke bawah. Isi kotak hasilnya mulai dari kanan (satuan) ke kiri. Kalau jumlahnya lebih dari 9, simpan 1 ke kolom sebelah kiri.',
    demo: '$23 + 15 = ?$'
  },
  Pengurangan: {
    text: 'Angka yang lebih besar selalu di atas. Isi kotak hasilnya dari kanan ke kiri. Kalau angka atas lebih kecil, pinjam 1 dari kolom kirinya.',
    demo: '$45 - 18 = ?$'
  },
  Perkalian: {
    text: 'Kalikan angka atas dengan angka bawah mulai dari satuan, lalu isi kotak hasilnya dari kanan ke kiri.',
    demo: '$32 \\times 4 = ?$',
    text3:
      'Di level ini ada 3 baris: hasil kali dengan satuan, hasil kali dengan puluhan (digeser satu kotak ke kiri), lalu jumlah keduanya.',
    demo3: '$32 \\times 14 = ?$'
  },
  Pembagian: {
    text: 'Isi hasil bagi di atas garis, satu angka setiap langkah. Di bawahnya tulis hasil kalinya (−), lalu sisanya bersama angka berikutnya yang diturunkan. Ulangi sampai sisanya 0.',
    demo: '$84 \\div 7 = ?$'
  },
  'Soal cerita': {
    text: 'Baca kalimat soalnya, lalu tulis jawaban akhirnya saja di satu kotak (tidak perlu bersusun). Tekan Enter untuk cek.'
  }
}

function Demo({ prompt }) {
  const layout = rumathLayout(prompt)
  return layout ? <RumathWork layout={layout} values={layout.expect} /> : null
}

export default function PracticeForm({ videos }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const user = useDb('sUser')
  const wanted = params.get('jenis')
  const [jenis, setJenis] = useState(() =>
    OPERATIONS.some((o) => o.name === wanted) ? wanted : 'Penjumlahan'
  )
  const [level, setLevel] = useState(1)
  const [guide, setGuide] = useState(false)
  const [error, setError] = useState('')
  const list = videos.filter((v) => v.kind === jenis)
  const next = list.find((v) => !v.done) ?? list[0]
  const doneCount = list.filter((v) => v.done).length
  const info = GUIDES[jenis]
  const long = jenis === 'Perkalian' && level === 3
  const operation = OPERATIONS.find((o) => o.name === jenis)

  const start = () => {
    setGuide(false)
    const res = startRumath(jenis, level)
    if (res.error) setError(res.error)
    else navigate(`/student/quiz/${res.id}`)
  }
  const step = (n, text) => (
    <>
      <StepNumber>{n}</StepNumber>
      {text}
    </>
  )

  return (
    <Wrapper className="page-content">
      <p className="pick-title">Pilih operasi</p>
      <div className="operations">
        {OPERATIONS.map((o) => {
          const on = o.name === jenis
          return (
            <button
              key={o.name}
              type="button"
              onClick={() => setJenis(o.name)}
              aria-pressed={on}
              className={cx('operation', on ? 'is-on' : 'is-off')}
            >
              <span className="operation-symbol">{o.symbol}</span>
              <span className="operation-name">{o.name}</span>
              {on && <span className="operation-dot" />}
            </button>
          )
        })}
      </div>
      <ol className="steps">
        <li>
          <p className="step-title">{step(1, 'Tonton video penjelasan dulu')}</p>
          {next ? (
            <Link to={`/student/rumath/video/${next.id}`} className="step-video">
              <VideoThumb
                kind={jenis}
                seconds={next.total}
                progress={next.percent}
                className="step-thumb"
              />
              <div className="step-body">
                <p className="step-name">{next.title}</p>
                <p className="step-meta">
                  Video {next.position} dari {list.length} · {clock(next.total)} · {doneCount}/
                  {list.length} selesai
                </p>
              </div>
              <Icon
                name={next.done ? 'circle-check' : 'circle-play'}
                className={cx('step-state', next.done ? 'is-done' : 'is-next')}
              />
            </Link>
          ) : (
            <p className="step-missing">Video {jenis} belum tersedia.</p>
          )}
        </li>
        <li>
          <p className="level-title">{step(2, 'Pilih level, lalu buat soal')}</p>
          <div className="levels">
            {LEVELS.map((l) => {
              const on = l.level === level
              return (
                <button
                  key={l.level}
                  type="button"
                  onClick={() => setLevel(l.level)}
                  aria-pressed={on}
                  className={cx('level', on ? 'is-on' : 'is-off')}
                >
                  <span className="level-name">{l.name}</span>
                  <span className="level-range">angka {l.range}</span>
                  {on && <span className="level-dot" />}
                </button>
              )
            })}
          </div>
        </li>
      </ol>
      {error && <p className="error">{error}</p>}
      <Button
        variant="accent"
        size="lg"
        className="generate"
        onClick={() => {
          setError('')
          setGuide(true)
        }}
      >
        Generate {RUMATH_COUNT} soal {jenis === 'Soal cerita' ? 'cerita' : jenis.toLowerCase()}
      </Button>
      <p className="cost">
        {RUMATH_COST} coin · sisa {user.coin} · langsung dapat laporan nilai
      </p>
      <Dialog open={guide} onClose={() => setGuide(false)} size="sm">
        <p className="guide-kicker">Cara mengisi</p>
        <p className="guide-title">
          {operation.symbol} {jenis}
        </p>
        <p className="guide-text">{long ? info.text3 : info.text}</p>
        <div className="guide-demo">
          {info.demo ? (
            <Demo prompt={long ? info.demo3 : info.demo} />
          ) : (
            <div className="story">
              <p className="story-text">
                “Budi punya 8 apel, lalu dapat 5 apel lagi. Berapa apel Budi sekarang?”
              </p>
              <span className="story-answer">13</span>
            </div>
          )}
        </div>
        <div className="tips">
          <p className="tip">
            <span className="tip-ok">5</span>
            Kotak hijau artinya angkamu benar.
          </p>
          <p className="tip">
            <span className="tip-bad">7</span>
            Kotak merah artinya salah, ganti angkanya sampai hijau.
          </p>
        </div>
        {user.coin < RUMATH_COST && (
          <p className="guide-warn">Coin kamu kurang. Isi coin dulu di Paket & Coin.</p>
        )}
        <Button
          variant="accent"
          size="lg"
          className="guide-start"
          disabled={user.coin < RUMATH_COST}
          onClick={start}
        >
          Mulai mengerjakan · {RUMATH_COST} coin
        </Button>
        <Button variant="ghost" className="guide-cancel" onClick={() => setGuide(false)}>
          Nanti dulu
        </Button>
      </Dialog>
    </Wrapper>
  )
}
