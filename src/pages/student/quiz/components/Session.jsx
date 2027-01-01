import { Dropdown } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { errorText } from '@/shared/admin/apiHelpers'
import QuestionBody from '@/shared/components/Question'
import { saveAttempt, submitAttempt } from '@/shared/student/actions'
import { isAnsweredTf, recordTiming, submitDailyQuiz } from '@/shared/student/dailyQuiz'
import { clock } from '@/shared/student/data'
import { submitExam } from '@/shared/student/examQuiz'
import { rumathAnswer, rumathLayout } from '@/shared/student/rumath'
import { Button, cx, Dialog, Icon, Logo } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { up } from '@/styles/theme'

import Answer from './Answer'

const Pills = styled.div`
  gap: 8px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  .pill {
    border-radius: 12px;
    height: 40px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    place-items: center;
  }

  /* Terjawab = isi penuh (sama dengan huruf opsi yang dipilih), supaya jelas beda dari yang kosong. */
  .pill.is-doubt {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .pill.is-done {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
  }
  .pill.is-empty {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.subtle};
  }
  /* Soal yang sedang dibuka: cincin dengan celah putih, tetap terlihat di semua status. */
  .pill.is-current {
    box-shadow:
      0 0 0 2px ${({ theme }) => theme.colors.card},
      0 0 0 4px ${({ theme }) => theme.colors.ink};
  }
`

const Legend = styled.ul`
  gap: 6px 14px;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  font-size: 12px;
  line-height: ${1.25 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
  li {
    gap: 6px;
    display: inline-flex;
    align-items: center;
  }
  .dot {
    border-radius: 4px;
    width: 12px;
    height: 12px;
    flex: none;
  }
  .dot.is-done {
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
  .dot.is-empty {
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: inset 0 0 0 1px ${({ theme }) => theme.colors.appBorder};
  }
  .dot.is-doubt {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.accent};
  }
`

const Wrapper = styled.div`
  background-color: ${({ theme }) => theme.colors.card};
  min-height: 100dvh;
  .quiz-bar {
    top: 0;
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    background-color: color-mix(in oklab, ${({ theme }) => theme.colors.card} 95%, transparent);
    position: sticky;
    z-index: 20;
  }
  .quiz-bar-row {
    gap: 16px;
    margin-inline: auto;
    padding-inline: 16px;
    height: 64px;
    max-width: 1100px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    ${up.sm} {
      padding-inline: 24px;
    }
  }
  .quiz-main {
    gap: 32px;
    margin-inline: auto;
    padding-inline: 16px;
    padding-bottom: 112px;
    padding-top: 20px;
    max-width: 1100px;
    display: grid;
    ${up.sm} {
      padding-inline: 24px;
    }
    ${up.lg} {
      padding-bottom: 48px;
      grid-template-columns: minmax(0, 1fr) 300px;
    }
  }
  .quiz-column {
    min-width: 0;
  }
  .quiz-head {
    gap: 16px;
    display: flex;
    align-items: center;
  }
  .quiz-meta {
    flex: 1 1 0%;
  }
  .quiz-title {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .quiz-count {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .quiz-track {
    border-radius: 9999px;
    margin-top: 8px;
    height: 4px;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .quiz-track-fill {
    border-radius: 9999px;
    height: 4px;
    background-color: ${({ theme }) => theme.colors.primaryFill};
    transition-property: width;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 0.15s;
  }
  .quiz-timer {
    border-radius: 16px;
    gap: 6px;
    padding-inline: 12px;
    height: 32px;
    display: inline-flex;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.accentSoft};
    font-weight: 600;
    align-items: center;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .quiz-timer-icon {
    width: 16px;
    height: 16px;
  }
  .quiz-bar-actions {
    gap: 8px;
    display: flex;
    align-items: center;
  }
  /* Di HP labelnya "Aa Huruf" supaya tombol Keluar tidak terdorong keluar layar */
  .quiz-size-word {
    text-transform: capitalize;
  }
  .quiz-size-long {
    display: none;
  }
  ${up.sm} {
    .quiz-size-long {
      display: inline;
    }
    .quiz-size-word {
      text-transform: none;
    }
  }
  .quiz-size-icon {
    font-size: 16px;
    font-weight: 700;
  }
  /* Ukuran "sedang" memakai ukuran bawaan tiap komponen (variabel tidak diisi) */
  .quiz-card.is-kecil {
    --quiz-prompt-size: 16px;
    --quiz-answer-size: 14px;
    --quiz-table-size: 12px;
  }
  .quiz-card.is-besar {
    --quiz-prompt-size: 23px;
    --quiz-answer-size: 20px;
    --quiz-table-size: 18px;
  }
  .quiz-card {
    margin-top: 16px;
    padding: 16px;
    border-radius: 20px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    ${up.sm} {
      padding: 24px;
    }
  }
  .quiz-divider {
    margin-top: 20px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .quiz-prompt {
    font-size: var(--quiz-prompt-size, 19px);
    font-weight: 400;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.625;
  }
  h1.quiz-prompt {
    font-weight: 600;
  }
  .quiz-nav {
    gap: 8px;
    padding-inline: 16px;
    padding-block: 12px;
    inset-inline: 0;
    bottom: 0;
    display: flex;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    background-color: ${({ theme }) => theme.colors.card};
    position: fixed;
    align-items: center;
    ${up.lg} {
      padding: 0;
      margin-top: 32px;
      position: static;
      border-width: 0px;
    }
  }
  .quiz-next {
    margin-left: auto;
    flex: 1 0 0%;
    ${up.sm} {
      flex: 0 0 auto;
    }
  }
  .quiz-pills {
    padding: 20px;
    margin-top: 32px;
    ${up.lg} {
      display: none;
    }
  }
  .quiz-submit {
    margin-top: 16px;
    width: 100%;
  }
  .quiz-side {
    gap: 16px;
    display: none;
    flex-direction: column;
    ${up.lg} {
      display: flex;
    }
  }
  .quiz-panel {
    padding: 20px;
  }
  .quiz-panel-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .quiz-panel-sub {
    margin-bottom: 12px;
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const isAnswered = (q, given) => {
  if (q.type === 'tf') return isAnsweredTf(q, given)
  if (q.type === 'rumath') return rumathAnswer(rumathLayout(q.prompt), given ?? []) !== ''
  return given !== undefined && given !== ''
}

// Pilihan ukuran huruf siswa, diingat di perangkatnya
const SIZE_KEY = 'quiz-font-size'
const SIZES = [
  { key: 'kecil', label: 'Kecil', px: 13 },
  { key: 'sedang', label: 'Sedang', px: 16 },
  { key: 'besar', label: 'Besar', px: 20 }
]
const savedSize = () => {
  try {
    const saved = localStorage.getItem(SIZE_KEY)
    return SIZES.some((s) => s.key === saved) ? saved : 'sedang'
  } catch {
    return 'sedang'
  }
}

export default function Session({ attempt }) {
  const navigate = useNavigate()
  // Nomor soal terakhir ikut tersimpan di percobaan, jadi login ulang kembali ke soal itu
  const [index, setIndex] = useState(() =>
    Math.min(Math.max(0, Number(attempt.index) || 0), attempt.questions.length - 1)
  )
  const [confirm, setConfirm] = useState(false)
  const [leave, setLeave] = useState(false)
  const [size, setSize] = useState(savedSize)
  const chooseSize = (key) => {
    setSize(key)
    try {
      localStorage.setItem(SIZE_KEY, key)
    } catch {
      // penyimpanan diblokir: pilihan tetap berlaku selama halaman terbuka
    }
  }
  const [now, setNow] = useState(Date.now)
  const [busy, setBusy] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const finished = useRef(false)
  // Quiz dari backend: waktu dicatat per soal. Daily Quiz tanpa timer; Uji Kom/Tryout memakai
  // batas waktu dari server (deadlineAt).
  const remote = Boolean(attempt.remote)
  const timed = !remote || Boolean(attempt.deadlineAt)
  const since = useRef(Date.now())
  const { questions, answers, doubts } = attempt
  const q = questions[index]
  const remaining = Math.max(
    0,
    Math.round(((attempt.deadlineAt ?? attempt.startedAt + attempt.minutes * 60000) - now) / 1000)
  )
  const answered = questions.filter((item, i) => isAnswered(item, answers[i])).length
  const last = index === questions.length - 1

  // Tambahkan lama di soal yang sedang dibuka ke catatan waktunya, lalu mulai hitung ulang
  const flushTiming = (answeredNow = false) => {
    if (!remote) return
    const at = Date.now()
    recordTiming(attempt.id, index, { spentMs: at - since.current, answered: answeredNow })
    since.current = at
  }

  const finish = async () => {
    if (finished.current) return
    finished.current = true
    if (!remote) {
      const id = submitAttempt(attempt.id)
      navigate(`/student/results/${id}`, { replace: true })
      return
    }
    setBusy(true)
    setSubmitError('')
    try {
      flushTiming()
      const id = await (attempt.exam ? submitExam(attempt.id) : submitDailyQuiz(attempt.id))
      navigate(`/student/results/${id}`, { replace: true })
    } catch (e) {
      // Jawaban tetap tersimpan, siswa bisa mencoba mengumpulkan lagi
      finished.current = false
      setBusy(false)
      setSubmitError(errorText(e))
    }
  }
  const finishRef = useRef(finish)
  finishRef.current = finish

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (timed && remaining === 0) finishRef.current()
  }, [remaining, timed])

  const setAnswer = (value) => {
    saveAttempt(attempt.id, { answers: { ...answers, [index]: value } })
    if (remote) recordTiming(attempt.id, index, { answered: true })
  }
  const doubt = doubts.includes(index)
  const toggleDoubt = () =>
    saveAttempt(attempt.id, {
      doubts: doubt ? doubts.filter((d) => d !== index) : [...doubts, index]
    })
  const go = (i) => {
    flushTiming()
    setIndex(i)
    saveAttempt(attempt.id, { index: i })
    window.scrollTo(0, 0)
  }

  const pills = (
    <>
      <Pills>
        {questions.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-current={i === index ? 'step' : undefined}
            aria-label={`Soal ${i + 1}`}
            className={cx(
              'pill',
              doubts.includes(i)
                ? 'is-doubt'
                : isAnswered(item, answers[i])
                  ? 'is-done'
                  : 'is-empty',
              i === index && 'is-current'
            )}
          >
            {i + 1}
          </button>
        ))}
      </Pills>
      <Legend aria-hidden="true">
        <li>
          <span className="dot is-done" /> Terjawab
        </li>
        <li>
          <span className="dot is-empty" /> Belum
        </li>
        <li>
          <span className="dot is-doubt" /> Ragu
        </li>
      </Legend>
    </>
  )

  return (
    <Wrapper>
      <header className="quiz-bar">
        <div className="quiz-bar-row">
          <Logo to="/student" width={100} />
          <div className="quiz-bar-actions">
            <Dropdown
              trigger={['click']}
              placement="bottomRight"
              menu={{
                selectable: true,
                selectedKeys: [size],
                onClick: ({ key }) => chooseSize(key),
                items: [
                  {
                    type: 'group',
                    label: 'Ukuran huruf soal dan jawaban',
                    children: SIZES.map((s) => ({
                      key: s.key,
                      label: <span style={{ fontSize: s.px }}>{s.label}</span>,
                      extra: size === s.key ? <Icon name="check" /> : null
                    }))
                  }
                ]
              }}
            >
              {/* span: Dropdown butuh elemen DOM, sedangkan Button tidak meneruskan ref */}
              <span>
                <Button variant="outline" size="sm" aria-label="Ukuran huruf">
                  <span className="quiz-size-icon">Aa</span>
                  <span>
                    <span className="quiz-size-long">Ukuran </span>
                    <span className="quiz-size-word">huruf</span>
                  </span>
                </Button>
              </span>
            </Dropdown>
            <Button variant="ghost" size="sm" onClick={() => setLeave(true)}>
              <Icon name="x" /> Keluar
            </Button>
          </div>
        </div>
      </header>
      <main className="quiz-main">
        <section className="quiz-column">
          <div className="quiz-head">
            <div className="quiz-meta">
              <p className="quiz-title">{attempt.title}</p>
              <p className="quiz-count">
                Soal {index + 1} dari {questions.length}
              </p>
              <div className="quiz-track">
                <div
                  className="quiz-track-fill"
                  style={{ width: `${((index + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
            {timed && (
              <span className="quiz-timer" aria-label="Sisa waktu">
                <Icon name="timer" className="quiz-timer-icon" />
                {clock(remaining)}
              </span>
            )}
          </div>
          <div className={cx('quiz-card', `is-${size}`)}>
            {q.type === 'rumath' ? (
              <h1 className="quiz-prompt">Isi kotaknya</h1>
            ) : (
              <QuestionBody
                prompt={q.prompt}
                media={q.media}
                parts={q.parts}
                className="quiz-prompt"
              />
            )}
            <div className="quiz-divider" />
            <Answer key={index} question={q} given={answers[index]} onChange={setAnswer} />
          </div>
          <div className="quiz-nav">
            <Button
              variant="outline"
              size="lg"
              disabled={index === 0}
              onClick={() => go(index - 1)}
              aria-label="Soal sebelumnya"
            >
              <Icon name="chevron-left" />
            </Button>
            <Button
              variant={doubt ? 'secondary' : 'ghost'}
              size="lg"
              aria-pressed={doubt}
              onClick={toggleDoubt}
            >
              <Icon name="bookmark" /> Ragu
            </Button>
            <Button
              size="lg"
              className="quiz-next"
              onClick={() => (last ? setConfirm(true) : go(index + 1))}
            >
              {last ? 'Kumpulkan' : 'Lanjut'} <Icon name={last ? 'send' : 'arrow-right'} />
            </Button>
          </div>
          <Card className="quiz-pills">
            {pills}
            <Button variant="secondary" className="quiz-submit" onClick={() => setConfirm(true)}>
              Kumpulkan sekarang
            </Button>
          </Card>
        </section>
        <aside className="quiz-side">
          <Card className="quiz-panel">
            <p className="quiz-panel-title">Nomor soal</p>
            <p className="quiz-panel-sub">
              {answered} dari {questions.length} terjawab
            </p>
            {pills}
            <Button variant="secondary" className="quiz-submit" onClick={() => setConfirm(true)}>
              Kumpulkan
            </Button>
          </Card>
        </aside>
      </main>

      <Dialog
        open={confirm}
        onClose={() => setConfirm(false)}
        size="sm"
        title="Kumpulkan jawaban?"
        description={`${answered} dari ${questions.length} soal terjawab${doubts.length ? `, ${doubts.length} masih ditandai ragu` : ''}. Setelah dikumpulkan, jawaban tidak bisa diubah.${submitError ? ` Gagal mengumpulkan: ${submitError}` : ''}`}
        footer={
          <>
            <Button variant="outline" disabled={busy} onClick={() => setConfirm(false)}>
              Cek lagi
            </Button>
            <Button disabled={busy} onClick={finish}>
              {busy ? 'Mengumpulkan…' : 'Kumpulkan'}
            </Button>
          </>
        }
      />
      <Dialog
        open={leave}
        onClose={() => setLeave(false)}
        size="sm"
        title="Keluar dari quiz?"
        description={
          timed
            ? 'Waktu tetap berjalan. Jawabanmu tersimpan dan bisa dilanjutkan selama waktu masih ada.'
            : 'Jawabanmu tersimpan di perangkat ini dan bisa dilanjutkan. Daily Quiz tidak dibatasi waktu.'
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setLeave(false)}>
              Lanjut mengerjakan
            </Button>
            <Button variant="danger" onClick={() => navigate(attempt.back)}>
              Keluar
            </Button>
          </>
        }
      />
    </Wrapper>
  )
}
