import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import { CURRICULUM, MAPEL } from '@/shared/curriculum'
import { useDb } from '@/shared/store'
import { startDaily } from '@/shared/student/actions'
import {
  DAILY_COUNT,
  DAILY_MINUTES,
  dailyUsed,
  EXTRA_COST,
  firstName,
  FREE_DAILY,
  STATIC
} from '@/shared/student/data'
import { MapelPicker } from '@/shared/student/ui'
import { Button, cx, Dialog, Field, Icon, Rumbi, Select } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import Stars from '../components/Stars'

const Hint = styled.span`
  font-weight: 400;
  color: ${({ theme }) => theme.colors.subtle};
`

const Wrapper = styled.div`
  .pick-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .pick-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .group-title {
    margin-bottom: 8px;
    margin-top: 16px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .picker {
    margin-inline: calc(4px * -1);
    padding-inline: 4px;
  }
  .fields {
    gap: 16px;
    margin-top: 20px;
    display: grid;
    ${up.sm} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .level-title {
    margin-bottom: 8px;
    margin-top: 20px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .levels {
    gap: 8px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    ${up.sm} {
      gap: 12px;
    }
  }
  .level {
    padding: 12px;
    border-radius: 16px;
    position: relative;
    text-align: left;
    ${transition};
    ${up.sm} {
      padding: 16px;
    }
  }
  .level.is-on {
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .level.is-off {
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .level-name {
    margin-top: 6px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .level-hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .level-radio {
    border-radius: 9999px;
    width: 18px;
    height: 18px;
    right: 12px;
    top: 12px;
    position: absolute;
  }
  .level-radio.is-on {
    border-width: 5px;
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: #ffffff;
  }
  .level-radio.is-off {
    border-width: 1px;
    border-color: #c9cbe0;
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
  .start {
    margin-top: 24px;
    width: 100%;
  }
  .confirm-head {
    gap: 16px;
    display: flex;
    align-items: center;
  }
  .confirm-rumbi {
    height: 80px;
    flex-shrink: 0;
  }
  .confirm-title {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .confirm-sub {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .facts {
    padding-block: 12px;
    margin-top: 20px;
    display: grid;
    border-block-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    grid-template-columns: repeat(3, minmax(0, 1fr));
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.appBorder};
      border-right-width: 1px;
    }
  }
  .fact-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .fact-value {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .confirm-note {
    margin-top: 16px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .confirm-warn {
    margin-top: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructive};
  }
  .confirm-start {
    margin-top: 20px;
    width: 100%;
  }
  .confirm-cancel {
    margin-top: 8px;
    width: 100%;
  }

  .fact.is-first {
    padding-right: 12px;
  }
  .fact.is-middle {
    padding-inline: 12px;
  }
  .fact.is-last {
    padding-left: 12px;
  }
`

const LEVELS = [
  { name: 'Mudah', stars: 1, hint: 'soal dasar' },
  { name: 'Sedang', stars: 2, hint: 'campuran' },
  { name: 'Sulit', stars: 3, hint: 'soal cerita' }
]

export default function DailyForm() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const user = useDb('sUser')
  const history = useDb('sHistory')
  const used = dailyUsed(history)
  const free = Math.max(0, FREE_DAILY - used)

  const initialMapel = MAPEL.includes(params.get('mapel')) ? params.get('mapel') : 'Matematika'
  const pickBidang = (mapel, name) =>
    CURRICULUM[mapel].find((b) => b.name === name) ?? CURRICULUM[mapel][0]
  const [mapel, setMapel] = useState(initialMapel)
  const [bidang, setBidang] = useState(() => pickBidang(initialMapel, params.get('bidang')).name)
  const babs = pickBidang(mapel, bidang).bab
  const [bab, setBab] = useState(() => {
    const wanted = params.get('bab')
    const list = pickBidang(initialMapel, params.get('bidang')).bab
    return (list.find((b) => b.name === wanted) ?? list[0]).name
  })
  const [subbab, setSubbab] = useState('')
  const [topik, setTopik] = useState('')
  const [level, setLevel] = useState(() =>
    LEVELS.some((l) => l.name === params.get('level')) ? params.get('level') : 'Mudah'
  )
  const [confirm, setConfirm] = useState(false)
  const [error, setError] = useState('')

  const chooseBidang = (name, m = mapel) => {
    setBidang(name)
    setBab(pickBidang(m, name).bab[0].name)
    setSubbab('')
  }
  const start = () => {
    setConfirm(false)
    const res = startDaily({ mapel, bidang, bab, subbab, topik, level })
    if (res.error) setError(res.error)
    else navigate(`/student/quiz/${res.id}`)
  }
  const optional = (text) => <Hint>{text}</Hint>

  return (
    <Wrapper className="page-content">
      <p className="pick-title">Pilih materi</p>
      <p className="pick-sub">
        {DAILY_COUNT} soal · {DAILY_MINUTES} menit
      </p>
      <p className="group-title">Mapel</p>
      <MapelPicker
        compact
        className="picker"
        items={MAPEL}
        value={mapel}
        onSelect={(m) => {
          setMapel(m)
          chooseBidang(CURRICULUM[m][0].name, m)
        }}
      />
      <div className="fields">
        <Field label="Bidang materi" htmlFor="bidang">
          <Select
            id="bidang"
            value={bidang}
            onChange={(e) => chooseBidang(e.target.value)}
            options={CURRICULUM[mapel].map((b) => b.name)}
          />
        </Field>
        <Field label="Bab" htmlFor="bab">
          <Select
            id="bab"
            value={bab}
            onChange={(e) => {
              setBab(e.target.value)
              setSubbab('')
            }}
            options={babs.map((b) => b.name)}
          />
        </Field>
        <Field label={optional('Sub bab (opsional)')} htmlFor="subbab">
          <Select
            id="subbab"
            value={subbab}
            onChange={(e) => setSubbab(e.target.value)}
            placeholder="Semua"
            options={STATIC.subBab[bab] ?? []}
          />
        </Field>
        <Field label={optional('Topik (opsional)')} htmlFor="topik">
          <Select
            id="topik"
            value={topik}
            onChange={(e) => setTopik(e.target.value)}
            placeholder="Semua"
            options={['Konsep dasar', 'Soal hitungan', 'Soal cerita']}
          />
        </Field>
      </div>
      <p className="level-title">Level</p>
      <div className="levels">
        {LEVELS.map((l) => {
          const on = l.name === level
          return (
            <button
              key={l.name}
              type="button"
              onClick={() => setLevel(l.name)}
              aria-pressed={on}
              className={cx('level', on ? 'is-on' : 'is-off')}
            >
              <Stars n={l.stars} />
              <p className="level-name">{l.name}</p>
              <p className="level-hint">{l.hint}</p>
              <span className={cx('level-radio', on ? 'is-on' : 'is-off')} />
            </button>
          )
        })}
      </div>
      {error && <p className="error">{error}</p>}
      <Button
        variant="accent"
        size="lg"
        className="start"
        onClick={() => {
          setError('')
          setConfirm(true)
        }}
      >
        <Icon name="zap" /> Mulai Daily Quiz
      </Button>
      <Dialog open={confirm} onClose={() => setConfirm(false)} size="sm">
        <div className="confirm-head">
          <Rumbi pose="waktu" className="confirm-rumbi" />
          <div>
            <p className="confirm-title">Siap mulai, {firstName(user)}?</p>
            <p className="confirm-sub">
              {bab} · level {level}
            </p>
          </div>
        </div>
        <div className="facts">
          {[
            ['Soal', DAILY_COUNT, 'fact is-first'],
            ['Waktu', `${DAILY_MINUTES} menit`, 'fact is-middle'],
            [`Jatah ke-${used + 1}`, free > 0 ? 'Gratis' : `${EXTRA_COST} coin`, 'fact is-last']
          ].map(([k, v, pad]) => (
            <div key={k} className={pad}>
              <p className="fact-label">{k}</p>
              <p className="fact-value">{v}</p>
            </div>
          ))}
        </div>
        <p className="confirm-note">
          Soal diambil acak dari bank soal. Setelah dikumpulkan, jawaban tidak bisa diubah. Poinnya
          masuk ke peringkat global.
        </p>
        {free <= 0 && user.coin < EXTRA_COST && (
          <p className="confirm-warn">Coin kamu {user.coin}, kurang untuk quiz tambahan.</p>
        )}
        <Button variant="accent" size="lg" className="confirm-start" onClick={start}>
          Mulai quiz
        </Button>
        <Button variant="ghost" className="confirm-cancel" onClick={() => setConfirm(false)}>
          Nanti dulu
        </Button>
      </Dialog>
    </Wrapper>
  )
}
