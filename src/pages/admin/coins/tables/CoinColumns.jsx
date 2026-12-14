import styled from 'styled-components'

import { Avatar, Icon } from '@/shared/ui'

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

const EditButton = styled.button`
  border-radius: 16px;
  gap: 6px;
  padding-inline: 12px;
  height: 32px;
  display: inline-flex;
  font-size: 12px;
  line-height: ${1 / 0.75};
  background-color: ${({ theme }) => theme.colors.primarySoft};
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.primary};
  .edit-icon {
    width: 14px;
    height: 14px;
  }
`

export default function coinColumns({ open }) {
  return [
    {
      head: 'Siswa',
      cell: (r) => (
        <Student>
          <Avatar n={r.avatar} className="student-avatar" />
          <span className="student-name">{r.name}</span>
        </Student>
      )
    },
    { head: 'Kelas', className: 'col-muted', cell: (r) => r.kelas },
    { head: 'Paket', cell: (r) => r.plan },
    { head: 'Akses', className: 'col-muted', cell: (r) => r.access },
    { head: 'Coin', className: 'col-strong', cell: (r) => r.coin.toLocaleString('id-ID') },
    { head: 'Berlaku s/d', className: 'col-muted', cell: (r) => r.until },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      className: 'col-right',
      cell: (r) => (
        <EditButton type="button" onClick={() => open('coin', [r.id])}>
          <Icon name="pencil" className="edit-icon" /> Edit
        </EditButton>
      )
    }
  ]
}
