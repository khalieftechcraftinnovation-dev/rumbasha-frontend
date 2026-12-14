import styled from 'styled-components'

import { RowActions } from '@/shared/admin/common'
import * as db from '@/shared/store'
import { Avatar, Status } from '@/shared/ui'

const Person = styled.span`
  gap: 12px;
  display: flex;
  align-items: center;
  .person-avatar {
    width: 36px;
    height: 36px;
  }
  .person-name {
    display: block;
    font-weight: 600;
  }
  .person-email {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function userColumns() {
  return [
    {
      head: 'Nama',
      cell: (u) => (
        <Person>
          <Avatar n={u.avatar} className="person-avatar" />
          <span>
            <span className="person-name">{u.name}</span>
            <span className="person-email">{u.email}</span>
          </span>
        </Person>
      )
    },
    { head: 'Role', className: 'col-small', cell: (u) => u.role },
    { head: 'Kelas / keterangan', className: 'col-muted', cell: (u) => u.note },
    {
      head: 'Status',
      cell: (u) => <Status tone={u.status === 'Aktif' ? 'success' : 'muted'}>{u.status}</Status>
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (u) => (
        <RowActions
          what={`akun ${u.name}`}
          editTo={`/admin/users/${u.id}`}
          onDelete={() => db.remove('users', u.id)}
        />
      )
    }
  ]
}
