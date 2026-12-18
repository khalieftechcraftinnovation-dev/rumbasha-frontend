import styled from 'styled-components'

import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import { Avatar } from '@/shared/ui'

import { avatarOf, manageableRoles, ROLE_LABEL } from '../constants'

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

const noteOf = (u) =>
  u.role === 'student'
    ? [u.grade?.name, u.branch?.name].filter(Boolean).join(' · ')
    : (u.branch?.name ?? 'Semua cabang')

export default function userColumns({ me, onDelete }) {
  const roles = manageableRoles(me)
  return [
    {
      title: 'Nama',
      render: (_, u) => (
        <Person>
          <Avatar n={avatarOf(u.id)} className="person-avatar" />
          <span>
            <span className="person-name">{u.name}</span>
            <span className="person-email">{u.email || u.username}</span>
          </span>
        </Person>
      )
    },
    {
      title: 'Role',
      className: 'col-small',
      render: (_, u) => ROLE_LABEL[u.role] ?? u.role
    },
    { title: 'Kelas / keterangan', className: 'col-muted', render: (_, u) => noteOf(u) },
    {
      title: 'Status',
      render: (_, u) => (
        <DataStatus tone={u.status === 'active' ? 'success' : 'muted'}>
          {u.status === 'active' ? 'Aktif' : 'Nonaktif'}
        </DataStatus>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, u) =>
        roles.includes(u.role) && (
          <DataActions
            what={`akun ${u.name}`}
            editTo={`/admin/users/${u.id}`}
            // Akun sendiri tidak bisa dihapus
            onDelete={u.id === me?.id ? undefined : () => onDelete(u)}
          />
        )
    }
  ]
}
