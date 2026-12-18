import styled from 'styled-components'

import { Avatar, cx } from '@/shared/ui'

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

export default function reportDetailColumns() {
  return [
    { title: '#', className: 'col-strong', render: (_, __, i) => i + 1 },
    {
      title: 'Siswa',
      render: (_, r) => (
        <Student>
          <Avatar n={r.avatar} className="student-avatar" />
          <span>
            <span className="student-name">{r.name}</span>
            <span className="student-school">{r.school}</span>
          </span>
        </Student>
      )
    },
    { title: 'Benar', render: (_, r) => r.correct },
    {
      title: 'Nilai',
      onCell: (r) => ({
        className: cx('col-strong', r.score >= 80 ? 'col-success' : r.score < 60 && 'col-danger')
      }),
      render: (_, r) => r.score
    },
    { title: 'Waktu', className: 'col-muted', render: (_, r) => r.time }
  ]
}
