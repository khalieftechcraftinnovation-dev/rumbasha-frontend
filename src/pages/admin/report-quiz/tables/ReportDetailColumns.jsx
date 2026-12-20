import styled from 'styled-components'

import { Avatar, cx } from '@/shared/ui'

import { avatarOf, duration, num } from '../constants'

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
  .student-school {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export const PARTICIPANT_HEAD = ['Peringkat', 'Siswa', 'Kode', 'Benar', 'Nilai', 'Poin', 'Waktu']

export const participantRow = (r) => [
  r.rank,
  r.student?.name,
  r.student?.student_code,
  r.correct_label,
  num(r.score),
  num(r.points, 0),
  duration(r.duration_seconds)
]

export default function reportDetailColumns() {
  return [
    { title: '#', className: 'col-strong', render: (_, r) => r.rank },
    {
      title: 'Siswa',
      render: (_, r) => (
        <Student>
          <Avatar n={avatarOf(r.student?.id)} className="student-avatar" />
          <span>
            <span className="student-name">{r.student?.name}</span>
            <span className="student-school">{r.student?.student_code}</span>
          </span>
        </Student>
      )
    },
    { title: 'Benar', render: (_, r) => r.correct_label },
    {
      title: 'Nilai',
      onCell: (r) => ({
        className: cx('col-strong', r.score >= 80 ? 'col-success' : r.score < 60 && 'col-danger')
      }),
      render: (_, r) => num(r.score)
    },
    { title: 'Poin', className: 'col-muted', render: (_, r) => num(r.points, 0) },
    { title: 'Waktu', className: 'col-muted', render: (_, r) => duration(r.duration_seconds) }
  ]
}
