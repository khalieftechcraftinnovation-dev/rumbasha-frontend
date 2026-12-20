import { Button } from '@/shared/ui'

import { fromWib } from '../../quizzes/constants'
import { nm, num } from '../constants'

/** Satu baris ringkasan event Uji Kom / Tryout (GET /quiz-reports). */
export const eventCells = (r) => [
  fromWib(r.start_at)?.format('DD MMM YYYY') ?? '—',
  r.name,
  [nm(r.education_level), nm(r.grade)].filter(Boolean).join(' · ') || '—',
  r.participants,
  num(r.average_score),
  num(r.highest_score, 0),
  num(r.lowest_score, 0)
]

export const EVENT_HEAD = [
  'Tanggal',
  'Quiz',
  'Kelas',
  'Peserta',
  'Rata-rata',
  'Tertinggi',
  'Terendah'
]

export default function reportQuizColumns() {
  return [
    ...EVENT_HEAD.map((h, i) => ({
      title: h,
      className: i === 1 || i === 4 ? 'col-strong' : 'col-muted',
      render: (_, r) => eventCells(r)[i]
    })),
    {
      title: 'Aksi',
      align: 'right',
      render: (_, r) => (
        <Button variant="secondary" size="sm" to={`/admin/report-quiz/${r.quiz_id}`}>
          Detail
        </Button>
      )
    }
  ]
}
