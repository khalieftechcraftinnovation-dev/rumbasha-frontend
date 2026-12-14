import styled from 'styled-components'

import { RowActions } from '@/shared/admin/common'
import { Avatar } from '@/shared/ui'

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

const FromQuiz = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  text-align: right;
  color: ${({ theme }) => theme.colors.subtle};
`

export default function leaderboardColumns({ board, setFix }) {
  return [
    { head: 'Peringkat', className: 'col-strong', cell: (r) => `#${r.rank}` },
    {
      head: 'Siswa',
      cell: (r) => (
        <Student>
          <Avatar n={r.avatar} className="student-avatar" />
          <span className="student-name">{r.name}</span>
        </Student>
      )
    },
    { head: 'Asal sekolah', className: 'col-muted', cell: (r) => r.school },
    {
      head: board === 'daily' ? 'Poin' : 'Skor',
      cell: (r) => r.score.toLocaleString('id-ID')
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (r) =>
        board === 'daily' ? (
          <RowActions what={r.name} onEdit={() => setFix(r)} />
        ) : (
          <FromQuiz>dari nilai quiz</FromQuiz>
        )
    }
  ]
}
