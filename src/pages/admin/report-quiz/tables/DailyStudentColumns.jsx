import styled from 'styled-components'

import { Avatar, Button } from '@/shared/ui'

import { avatarOf, duration, nm, num } from '../constants'

const Student = styled.span`
  gap: 12px;
  display: flex;
  align-items: center;
  .student-avatar {
    width: 32px;
    height: 32px;
  }
  .student-name {
    display: block;
    font-weight: 600;
  }
  .student-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Sub = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

/** Satu baris rekap siswa (GET /daily-quiz-reports): kolom yang sama dipakai di per-mapel. */
export const recapCells = (r) => [
  r.total_quizzes,
  num(r.average_score),
  `${r.correct_count}/${r.total_questions}`,
  num(r.total_points, 0),
  duration(r.average_duration_seconds)
]

export const RECAP_HEAD = ['Quiz', 'Rata-rata nilai', 'Benar', 'Poin', 'Rata-rata durasi']

export const DAILY_EXPORT_HEAD = [
  'Peringkat',
  'Siswa',
  'Kode',
  'Jenjang',
  'Kelas',
  ...RECAP_HEAD,
  'Salah'
]

export const dailyExportRow = (r) => [
  r.rank,
  r.student?.name,
  r.student?.student_code,
  nm(r.student?.education_level),
  nm(r.student?.grade),
  ...recapCells(r),
  r.wrong_count
]

export default function dailyStudentColumns({ search }) {
  return [
    { title: '#', className: 'col-strong', render: (_, r) => r.rank },
    {
      title: 'Siswa',
      render: (_, r) => (
        <Student>
          <Avatar n={avatarOf(r.student?.id)} className="student-avatar" />
          <span>
            <span className="student-name">{r.student?.name}</span>
            <span className="student-sub">{r.student?.student_code}</span>
          </span>
        </Student>
      )
    },
    {
      title: 'Kelas',
      className: 'col-muted col-nowrap',
      render: (_, r) =>
        [nm(r.student?.education_level), nm(r.student?.grade)].filter(Boolean).join(' · ') || '—'
    },
    {
      title: RECAP_HEAD[0],
      className: 'col-muted',
      render: (_, r) => (
        <>
          {r.total_quizzes}
          <Sub>
            M{r.quizzes_by_difficulty?.easy ?? 0} · S{r.quizzes_by_difficulty?.medium ?? 0} · S
            {r.quizzes_by_difficulty?.hard ?? 0}
          </Sub>
        </>
      )
    },
    { title: RECAP_HEAD[1], className: 'col-strong', render: (_, r) => num(r.average_score) },
    {
      title: RECAP_HEAD[2],
      className: 'col-muted col-nowrap',
      render: (_, r) => (
        <>
          {r.correct_count}/{r.total_questions}
          <Sub>{num(r.correct_percent, 0)}% benar</Sub>
        </>
      )
    },
    { title: RECAP_HEAD[3], className: 'col-muted', render: (_, r) => num(r.total_points, 0) },
    {
      title: RECAP_HEAD[4],
      className: 'col-muted col-nowrap',
      render: (_, r) => duration(r.average_duration_seconds)
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, r) => (
        <Button
          variant="secondary"
          size="sm"
          to={`/admin/report-quiz/siswa/${r.student?.id}${search ?? ''}`}
        >
          Detail
        </Button>
      )
    }
  ]
}
