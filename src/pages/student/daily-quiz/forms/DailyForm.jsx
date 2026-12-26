import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { dailyQuizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { useLevel } from '@/shared/admin/usePlacementOptions'
import { LEVELS, startDailyQuiz, TOTALS } from '@/shared/student/dailyQuiz'
import { MapelPicker } from '@/shared/student/ui'
import { Button, cx, Dialog, Field, Icon, Rumbi, Select } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import Stars from '../components/Stars'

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
    background-color: ${({ theme }) => theme.colors.card};
  }
  .level-radio.is-off {
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.borderStrong};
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
  .hint {
    margin-top: 6px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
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

const labelOf = (options, value) => options.find((o) => o.value === value)?.label

/** quota: { freeLeft, cost, coin, used } dari halaman; nilai yang belum diketahui berupa null. */
export default function DailyForm({ quota }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [pick, setPick] = useState({})
  const [level, setLevel] = useState(
    () => LEVELS.find((l) => l.name === params.get('level')) ?? LEVELS[0]
  )
  const [total, setTotal] = useState(TOTALS[0])
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // Pilihan yang belum disentuh mengikuti bawaan: kelas default backend, mapel dan bidang pertama,
  // atau nama dari alamat halaman (?mapel=&bidang=&bab=).
  const grades = useFetch(() => dailyQuizService.gradeOptions(), [])
  const gradeRows = (grades.data ?? []).map((g) => ({
    value: g.id ?? g.value,
    label: g.name,
    row: g
  }))
  const gradeId = pick.grade_id ?? (gradeRows.find((g) => g.row.is_default) ?? gradeRows[0])?.value
  const grade = gradeRows.find((g) => g.value === gradeId)?.row

  const subjects = useLevel(
    'subject',
    { grade_id: gradeId, education_level_id: grade?.education_level_id },
    Boolean(gradeId)
  )
  const named = (options, name) => options.find((o) => o.label === name)?.value
  const subjectId =
    pick.subject_id ?? named(subjects.options, params.get('mapel')) ?? subjects.options[0]?.value
  const fields = useLevel(
    'subject_field',
    { subject_id: subjectId, grade_id: gradeId },
    Boolean(subjectId)
  )
  const fieldId =
    pick.subject_field_id ?? named(fields.options, params.get('bidang')) ?? fields.options[0]?.value
  const chapters = useLevel('chapter', { subject_field_id: fieldId }, Boolean(fieldId))
  // null = siswa memilih "Semua", jadi nama bab dari alamat halaman tidak dipakai lagi
  const chapterId =
    pick.chapter_id === null
      ? undefined
      : (pick.chapter_id ?? named(chapters.options, params.get('bab')))
  const subchapters = useLevel('subchapter', { chapter_id: chapterId }, Boolean(chapterId))
  const subchapterId = pick.subchapter_id
  const topics = useLevel('topic', { subchapter_id: subchapterId }, Boolean(subchapterId))
  const topicId = pick.topic_id

  // Mengubah satu tingkat mengosongkan tingkat di bawahnya
  const ORDER = [
    'grade_id',
    'subject_id',
    'subject_field_id',
    'chapter_id',
    'subchapter_id',
    'topic_id'
  ]
  const choose = (key, value) =>
    setPick((p) => ({
      ...Object.fromEntries(ORDER.slice(0, ORDER.indexOf(key)).map((k) => [k, p[k]])),
      [key]: value || null
    }))

  const title = [
    labelOf(topics.options, topicId) ??
      labelOf(subchapters.options, subchapterId) ??
      labelOf(chapters.options, chapterId) ??
      labelOf(fields.options, fieldId),
    level.name
  ]
    .filter(Boolean)
    .join(' · ')
  const ready = Boolean(subjectId && fieldId)
  const loadError = grades.error ?? subjects.error ?? fields.error

  const start = async () => {
    setConfirm(false)
    setBusy(true)
    setError('')
    try {
      const placement = Object.fromEntries(
        Object.entries({
          grade_id: gradeId,
          subject_id: subjectId,
          subject_field_id: fieldId,
          chapter_id: chapterId,
          subchapter_id: subchapterId,
          topic_id: topicId
        }).filter(([, v]) => v)
      )
      const res = await startDailyQuiz({ placement, difficulty: level.value, total, title })
      navigate(res.submitted ? `/student/results/${res.id}` : `/student/quiz/${res.id}`)
    } catch (e) {
      setError(
        e.status === 402 ? `Coin kamu kurang untuk quiz tambahan. ${errorText(e)}` : errorText(e)
      )
    } finally {
      setBusy(false)
    }
  }

  const free = quota.freeLeft
  const jatah = free === null ? 'Sesuai jatah' : free > 0 ? 'Gratis' : `${quota.cost ?? '?'} coin`
  const short = free === 0 && quota.cost !== null && quota.coin !== null && quota.coin < quota.cost

  return (
    <Wrapper className="page-content">
      <p className="pick-title">Pilih materi</p>
      <p className="pick-sub">{total} soal · tanpa batas waktu</p>
      <div className="fields">
        <Field label="Kelas" htmlFor="kelas">
          <Select
            id="kelas"
            value={gradeId}
            onChange={(e) => choose('grade_id', e.target.value)}
            options={gradeRows}
            disabled={grades.loading}
          />
        </Field>
      </div>
      <p className="group-title">Mapel</p>
      <MapelPicker
        compact
        className="picker"
        items={subjects.options.map((o) => o.label)}
        value={labelOf(subjects.options, subjectId)}
        onSelect={(name) => choose('subject_id', named(subjects.options, name))}
      />
      {!subjects.loading && gradeId && subjects.options.length === 0 && (
        <p className="hint">Belum ada mapel untuk kelas ini.</p>
      )}
      <div className="fields">
        <Field label="Bidang materi" htmlFor="bidang">
          <Select
            id="bidang"
            value={fieldId}
            onChange={(e) => choose('subject_field_id', e.target.value)}
            options={fields.options}
            disabled={!subjectId}
          />
        </Field>
        <Field label="Bab" htmlFor="bab">
          <Select
            id="bab"
            value={chapterId}
            onChange={(e) => choose('chapter_id', e.target.value)}
            placeholder="Semua"
            options={chapters.options}
            disabled={!fieldId}
          />
        </Field>
        <Field label="Sub bab" htmlFor="subbab">
          <Select
            id="subbab"
            value={subchapterId}
            onChange={(e) => choose('subchapter_id', e.target.value)}
            placeholder="Semua"
            options={subchapters.options}
            disabled={!chapterId}
          />
        </Field>
        <Field label="Topik" htmlFor="topik">
          <Select
            id="topik"
            value={topicId}
            onChange={(e) => choose('topic_id', e.target.value)}
            placeholder="Semua"
            options={topics.options}
            disabled={!subchapterId}
          />
        </Field>
      </div>
      <p className="level-title">Level</p>
      <div className="levels">
        {LEVELS.map((l) => {
          const on = l.value === level.value
          return (
            <button
              key={l.value}
              type="button"
              onClick={() => setLevel(l)}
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
      <p className="level-title">Jumlah soal</p>
      <div className="levels">
        {TOTALS.map((n) => {
          const on = n === total
          return (
            <button
              key={n}
              type="button"
              onClick={() => setTotal(n)}
              aria-pressed={on}
              className={cx('level', on ? 'is-on' : 'is-off')}
            >
              <p className="level-name">{n} soal</p>
              <span className={cx('level-radio', on ? 'is-on' : 'is-off')} />
            </button>
          )
        })}
      </div>
      {(error || loadError) && <p className="error">{error || errorText(loadError)}</p>}
      <Button
        variant="accent"
        size="lg"
        className="start"
        disabled={!ready || busy}
        onClick={() => {
          setError('')
          setConfirm(true)
        }}
      >
        <Icon name="zap" /> {busy ? 'Menyiapkan soal…' : 'Mulai Daily Quiz'}
      </Button>
      <Dialog open={confirm} onClose={() => setConfirm(false)} size="sm">
        <div className="confirm-head">
          <Rumbi pose="waktu" className="confirm-rumbi" />
          <div>
            <p className="confirm-title">Siap mulai?</p>
            <p className="confirm-sub">{title}</p>
          </div>
        </div>
        <div className="facts">
          {[
            ['Soal', total, 'fact is-first'],
            ['Waktu', 'Bebas', 'fact is-middle'],
            [free === null ? 'Jatah' : `Jatah ke-${quota.used + 1}`, jatah, 'fact is-last']
          ].map(([k, v, pad]) => (
            <div key={k} className={pad}>
              <p className="fact-label">{k}</p>
              <p className="fact-value">{v}</p>
            </div>
          ))}
        </div>
        <p className="confirm-note">
          Soal diambil acak dari bank soal. Setelah dikumpulkan, jawaban tidak bisa diubah. Poinnya
          masuk ke peringkat Daily Quiz bulan ini.
        </p>
        {short && (
          <p className="confirm-warn">Coin kamu {quota.coin}, kurang untuk quiz tambahan.</p>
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
