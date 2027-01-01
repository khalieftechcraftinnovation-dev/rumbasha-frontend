import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import ThemeToggle from '@/layouts/ThemeToggle'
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
  display: flex;
  flex-wrap: wrap;
  .pill {
    border-radius: 9999px;
    width: 44px;
    height: 44px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    place-items: center;
    border-width: 1px;
    border-color: transparent;
  }
  .pill.is-empty {
    border-color: ${({ theme }) => theme.colors.appBorder};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .pill.is-done {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
  }
  .pill.is-doubt {
    border-width: 2px;
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accentInk};
  }
  /* Soal yang sedang dibuka: isi gelap dengan cincin bercelah. Status ragu tetap terlihat dari
     warna cincinnya. */
  .pill.is-current {
    border-color: transparent;
    background-color: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.card};
    box-shadow:
      0 0 0 2px ${({ theme }) => theme.colors.card},
      0 0 0 4px ${({ theme }) => theme.colors.ink};
  }
  .pill.is-current.is-doubt {
    box-shadow:
      0 0 0 2px ${({ theme }) => theme.colors.card},
      0 0 0 4px ${({ theme }) => theme.colors.accent};
  }
`

const Legend = styled.ul`
  gap: 6px 14px;
  margin: 0 0 14px;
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
    border-radius: 9999px;
    width: 10px;
    height: 10px;
    flex: none;
    border-width: 1px;
  }
  .dot.is-done {
    border-color: ${({ theme }) => theme.colors.primaryFill};
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
  .dot.is-doubt {
    border-color: ${({ theme }) => theme.colors.accent};
  }
  .dot.is-empty {
    border-color: ${({ theme }) => theme.colors.appBorder};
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
  .quiz-bar-actions {
    gap: 8px;
    display: flex;
    align-items: center;
  }
  .quiz-main {
    column-gap: 32px;
    align-content: start;
    margin-inline: auto;
    padding-inline: 16px;
    padding-bottom: 196px;
    padding-top: 20px;
    max-width: 1100px;
    display: grid;
    ${up.sm} {
      padding-inline: 24px;
    }
    ${up.lg} {
      padding-bottom: 24px;
      grid-template-columns: minmax(0, 1fr) 300px;
    }
  }
  .quiz-column {
    min-width: 0;
  }
  /* Judul dan progres membentang dua kolom, supaya panel nomor mulai sejajar dengan baris "Soal" */
  .quiz-head {
    grid-column: 1 / -1;
    position: relative;
    overflow: hidden;
    gap: 12px;
    min-height: 68px;
    padding: 12px 16px 16px;
    display: flex;
    align-items: center;
    border-radius: 20px;
    ${up.sm} {
      padding-inline: 20px;
    }
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  /* Satu baris: judul panjang turun baris di kolomnya sendiri, timer dan tombol tetap sejajar */
  .quiz-meta {
    flex: 1 1 0%;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .quiz-head-actions {
    gap: 6px;
    flex: none;
    display: flex;
    align-items: center;
    ${up.sm} {
      gap: 8px;
    }
  }
  .quiz-head-actions > * {
    padding-inline: 10px;
    ${up.sm} {
      padding-inline: 12px;
    }
  }
  .quiz-kind {
    margin-bottom: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .quiz-title {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .quiz-track {
    position: absolute;
    inset-inline: 0;
    bottom: 0;
    height: 6px;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .quiz-track-fill {
    border-radius: 0 9999px 9999px 0;
    height: 6px;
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
  .quiz-tools {
    gap: 8px;
    margin-top: 16px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
  .quiz-number,
  .quiz-size {
    height: 40px;
    display: inline-flex;
    align-items: center;
    border-radius: 9999px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .quiz-number {
    padding-inline: 14px;
    font-weight: 600;
  }
  .quiz-size {
    gap: 4px;
    padding-inline: 12px 4px;
  }
  .quiz-size-label {
    margin-right: 4px;
  }
  .quiz-size-long {
    display: none;
    ${up.sm} {
      display: inline;
    }
  }
  .quiz-size-btn {
    width: 32px;
    height: 32px;
    border-radius: 9999px;
    font-weight: 700;
    line-height: 1;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .quiz-size-btn.is-on {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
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
    margin-top: 12px;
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
  /* Bar bawah: daftar nomor + navigasi. Di HP menempel di layar; di desktop hanya navigasi,
     menempel di bawah kolom soal (nomornya ada di panel kanan). */
  .quiz-dock {
    position: fixed;
    inset-inline: 0;
    bottom: 0;
    z-index: 10;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    background-color: ${({ theme }) => theme.colors.card};
    padding-bottom: env(safe-area-inset-bottom);
    ${up.lg} {
      position: sticky;
      margin-top: 20px;
      border-top-width: 0;
    }
  }
  .quiz-dock-pills {
    padding: 10px 16px 0;
    ${up.lg} {
      display: none;
    }
  }
  .quiz-dock-pills ul {
    margin-bottom: 4px;
  }
  /* Satu baris yang bisa digeser; padding memberi ruang untuk cincin nomor yang sedang dibuka */
  .quiz-dock-pills .pill-list {
    position: relative;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 5px;
    margin-inline: -5px;
    scrollbar-width: none;
  }
  .quiz-dock-pills .pill {
    flex: none;
    width: 40px;
    height: 40px;
  }
  /* Layar pendek (HP mendatar): keterangan disembunyikan supaya soal tetap terbaca */
  @media (max-height: 480px) {
    .quiz-dock-pills ul {
      display: none;
    }
  }
  .quiz-nav {
    gap: 8px;
    padding-inline: 16px;
    padding-block: 10px 12px;
    display: flex;
    align-items: center;
    ${up.lg} {
      padding: 12px 0;
    }
  }
  /* Di HP sempit ketiga tombol harus muat sebaris */
  .quiz-nav button {
    padding-inline: 14px;
    ${up.sm} {
      padding-inline: 24px;
    }
  }
  /* Logo, timer, tombol tema, dan keluar harus muat sebaris di HP */
  @media (max-width: 399px) {
    .quiz-exit-label {
      display: none;
    }
  }
  @media (max-width: 359px) {
    .quiz-head {
      gap: 8px;
      padding-inline: 12px;
    }
    .quiz-head-actions {
      gap: 4px;
    }
    .quiz-head-actions > * {
      padding-inline: 8px;
    }
    .quiz-nav {
      gap: 2px;
      padding-inline: 8px;
    }
    .quiz-nav button {
      padding-inline: 10px;
    }
  }
  /* "Ragu-ragu" di kiri; panah kembali dan "Selanjutnya" merapat ke kanan */
  .quiz-doubt {
    margin-right: auto;
  }
  /* Oranye, sama dengan tanda ragu di daftar nomor */
  .quiz-nav .quiz-doubt {
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .quiz-nav .quiz-doubt[aria-pressed='true'] {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.accent};
  }
  .quiz-side {
    margin-top: 16px;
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
    margin-bottom: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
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
  { key: 'kecil', label: 'Huruf kecil', px: 12 },
  { key: 'sedang', label: 'Huruf sedang', px: 16 },
  { key: 'besar', label: 'Huruf besar', px: 22 }
]
const savedSize = () => {
  try {
    const saved = localStorage.getItem(SIZE_KEY)
    return SIZES.some((s) => s.key === saved) ? saved : 'sedang'
  } catch {
    return 'sedang'
  }
}

// Jenis pengerjaan yang ditulis di atas judul materi
const KIND_LABEL = { daily: 'Daily Quiz', ujikom: 'Uji Kom', tryout: 'Tryout', rumath: 'RUMATH' }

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
  // Nomor yang sedang dibuka digeser ke tengah daftar di bar bawah (halaman tidak ikut bergulir)
  const dockRef = useRef(null)
  useEffect(() => {
    const list = dockRef.current?.querySelector('.pill-list')
    const current = list?.querySelector('.is-current')
    if (current) list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2
  }, [index])

  // Card header sudah tergulir ke balik bar atas: timer ikut ditampilkan di bar
  const headRef = useRef(null)
  const [headHidden, setHeadHidden] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setHeadHidden(!entry.isIntersecting), {
      rootMargin: '-64px 0px 0px 0px'
    })
    observer.observe(headRef.current)
    return () => observer.disconnect()
  }, [])

  const go = (i) => {
    flushTiming()
    setIndex(i)
    saveAttempt(attempt.id, { index: i })
    window.scrollTo(0, 0)
  }

  // Hitungan mengikuti warna nomor: soal bertanda ragu tidak ikut "dijawab" atau "belum"
  const doneCount = questions.filter(
    (item, i) => !doubts.includes(i) && isAnswered(item, answers[i])
  ).length
  const kind = KIND_LABEL[attempt.type]
  // Sebagian judul sudah diawali jenisnya ("Daily Quiz · Pecahan"), jadi tidak ditulis dua kali
  const title = kind ? attempt.title.replace(`${kind} · `, '') : attempt.title
  const timer = timed && (
    <span className="quiz-timer" aria-label="Sisa waktu">
      <Icon name="timer" className="quiz-timer-icon" />
      {clock(remaining)}
    </span>
  )
  const pills = (
    <>
      <Legend>
        <li>
          <span className="dot is-done" /> {doneCount} dijawab
        </li>
        <li>
          <span className="dot is-doubt" /> {doubts.length} ragu-ragu
        </li>
        <li>
          <span className="dot is-empty" /> {questions.length - doneCount - doubts.length} belum
        </li>
      </Legend>
      <Pills className="pill-list">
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
    </>
  )

  return (
    <Wrapper>
      <header className="quiz-bar">
        <div className="quiz-bar-row">
          <Logo to="/student" width={100} />
          <div className="quiz-bar-actions">
            {headHidden && timer}
            <ThemeToggle />
            <Button variant="ghost" size="sm" aria-label="Keluar" onClick={() => setLeave(true)}>
              <Icon name="x" /> <span className="quiz-exit-label">Keluar</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="quiz-main">
        <div className="quiz-head" ref={headRef}>
          <div className="quiz-meta">
            {kind && <p className="quiz-kind">{kind}</p>}
            <p className="quiz-title">{title}</p>
            <div className="quiz-track">
              <div
                className="quiz-track-fill"
                style={{ width: `${((index + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="quiz-head-actions">
            {timer}
            <Button variant="outline" size="sm" onClick={() => setConfirm(true)}>
              Kumpulkan
            </Button>
          </div>
        </div>
        <section className="quiz-column">
          <div className="quiz-tools">
            <p className="quiz-number">Soal: {index + 1}</p>
            <div className="quiz-size" role="group" aria-label="Ukuran font soal">
              <span className="quiz-size-label" aria-hidden="true">
                Ukuran font<span className="quiz-size-long"> soal</span>:
              </span>
              {SIZES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  title={s.label}
                  aria-label={s.label}
                  aria-pressed={size === s.key}
                  className={cx('quiz-size-btn', size === s.key && 'is-on')}
                  style={{ fontSize: s.px }}
                  onClick={() => chooseSize(s.key)}
                >
                  A
                </button>
              ))}
            </div>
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
          <div className="quiz-dock">
            <div className="quiz-dock-pills" ref={dockRef}>
              {pills}
            </div>
            <div className="quiz-nav">
              <Button
                variant="ghost"
                size="lg"
                className="quiz-doubt"
                aria-pressed={doubt}
                onClick={toggleDoubt}
              >
                <Icon name="flag" /> Ragu-ragu
              </Button>
              <Button
                variant="ghost"
                size="lg"
                disabled={index === 0}
                onClick={() => go(index - 1)}
                aria-label="Soal sebelumnya"
              >
                <Icon name="arrow-left" />
              </Button>
              <Button size="lg" onClick={() => (last ? setConfirm(true) : go(index + 1))}>
                {last ? 'Kumpulkan' : 'Selanjutnya'} <Icon name={last ? 'send' : 'chevron-right'} />
              </Button>
            </div>
          </div>
        </section>
        <aside className="quiz-side">
          <Card className="quiz-panel">
            <p className="quiz-panel-title">Nomor soal</p>
            {pills}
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
