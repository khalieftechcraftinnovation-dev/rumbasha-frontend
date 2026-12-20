import { durationText, rupiahCoin } from '../utils'
import { studentCell } from './DailyColumns'

const score = (v) => (v === null || v === undefined ? '—' : Number(v).toLocaleString('id-ID'))

/** Peringkat 1 quiz Uji Kom / Tryout (GET /leaderboards/quizzes/{id}). */
export const quizColumns = [
  { title: 'Peringkat', className: 'col-strong', render: (_, r) => `#${r.rank}` },
  { title: 'Siswa', render: studentCell },
  { title: 'Poin', className: 'col-strong', render: (_, r) => score(r.points) },
  { title: 'Nilai', className: 'col-muted', render: (_, r) => score(r.score) },
  {
    title: 'Waktu',
    className: 'col-muted',
    render: (_, r) => durationText(r.duration_seconds)
  },
  {
    title: 'Hadiah',
    className: 'col-muted',
    render: (_, r) => (r.prize_coins ? rupiahCoin(r.prize_coins) : '—')
  }
]

export const QUIZ_EXPORT_HEAD = ['Peringkat', 'Siswa', 'Poin', 'Nilai', 'Waktu', 'Hadiah (coin)']

export const quizExportRow = (r) => [
  r.rank,
  r.student?.name,
  r.points,
  r.score,
  durationText(r.duration_seconds),
  r.prize_coins || 0
]
