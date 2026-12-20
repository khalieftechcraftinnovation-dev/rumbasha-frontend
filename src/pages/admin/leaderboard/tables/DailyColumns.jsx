import dayjs from 'dayjs'
import styled from 'styled-components'

import { Avatar } from '@/shared/ui'

import { avatarOf } from '../../users/constants'
import { durationText, rupiahCoin } from '../utils'

const Student = styled.span`
  gap: 12px;
  display: flex;
  align-items: center;
  .student-avatar {
    width: 32px;
    height: 32px;
  }
  .student-name {
    font-weight: 600;
  }
`

export const studentCell = (_, r) => (
  <Student>
    <Avatar n={avatarOf(r.student?.id ?? r.rank)} className="student-avatar" />
    <span className="student-name">{r.student?.name ?? '—'}</span>
  </Student>
)

const classText = (r) => [r.education_level?.name, r.grade?.name].filter(Boolean).join(' · ') || '—'

export const rankingColumns = [
  { title: 'Peringkat', className: 'col-strong', render: (_, r) => `#${r.rank}` },
  { title: 'Siswa', render: studentCell },
  { title: 'Kelas', className: 'col-muted', render: (_, r) => classText(r) },
  { title: 'Poin', render: (_, r) => Number(r.points).toLocaleString('id-ID') },
  {
    title: 'Total waktu',
    className: 'col-muted',
    render: (_, r) => durationText(r.duration_seconds)
  },
  { title: 'Jumlah quiz', className: 'col-muted', render: (_, r) => r.quiz_count }
]

export const prizeColumns = [
  { title: 'Kelas', className: 'col-muted', render: (_, r) => r.grade?.name ?? '—' },
  { title: 'Peringkat', className: 'col-strong', render: (_, r) => `#${r.rank}` },
  { title: 'Siswa', render: studentCell },
  { title: 'Poin', render: (_, r) => Number(r.points).toLocaleString('id-ID') },
  {
    title: 'Total waktu',
    className: 'col-muted',
    render: (_, r) => durationText(r.duration_seconds)
  },
  { title: 'Hadiah', className: 'col-strong', render: (_, r) => rupiahCoin(r.coin_amount) },
  {
    title: 'Dibagikan',
    className: 'col-muted',
    render: (_, r) => (r.awarded_at ? dayjs(r.awarded_at).format('D MMM YYYY') : 'Belum')
  }
]
