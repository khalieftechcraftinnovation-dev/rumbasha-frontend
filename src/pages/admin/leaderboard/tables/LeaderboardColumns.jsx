import styled from 'styled-components'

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

export default function leaderboardColumns({ board }) {
  return [
    { title: 'Peringkat', className: 'col-strong', render: (_, r) => `#${r.rank}` },
    {
      title: 'Siswa',
      render: (_, r) => (
        <Student>
          <Avatar n={r.avatar} className="student-avatar" />
          <span className="student-name">{r.name}</span>
        </Student>
      )
    },
    { title: 'Asal sekolah', className: 'col-muted', render: (_, r) => r.school },
    {
      title: board === 'daily' ? 'Poin' : 'Skor',
      render: (_, r) => r.score.toLocaleString('id-ID')
    },
    {
      title: 'Aksi',
      align: 'right',
      render: () => <FromQuiz>dari nilai quiz</FromQuiz>
    }
  ]
}
