import dayjs from 'dayjs'
import styled from 'styled-components'

import DataActions from '@/shared/admin/components/DataActions'
import { Avatar } from '@/shared/ui'

import { avatarOf } from '../../users/constants'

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
  .student-code {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Small = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const hasOverride = (access) =>
  Boolean(access?.overrides) && Object.keys(access.overrides).length > 0

export const classText = (u) =>
  [u.education_level?.name, u.grade?.name].filter(Boolean).join(' · ') || '—'

export const accessText = (u) => (u.access?.feature_labels ?? []).join(', ') || '—'

export const untilText = (u) =>
  u.access?.end_date ? dayjs(u.access.end_date).format('D MMM YYYY') : '—'

export default function coinColumns({ onManage }) {
  return [
    {
      title: 'Siswa',
      render: (_, u) => (
        <Student>
          <Avatar n={avatarOf(u.id)} className="student-avatar" />
          <span>
            <span className="student-name">{u.name}</span>
            {u.student_code && <span className="student-code">{u.student_code}</span>}
          </span>
        </Student>
      )
    },
    { title: 'Kelas', className: 'col-muted', render: (_, u) => classText(u) },
    { title: 'Paket', render: (_, u) => u.access?.plan?.name ?? 'Tanpa paket' },
    {
      title: 'Akses',
      className: 'col-muted',
      render: (_, u) => (
        <>
          {accessText(u)}
          {hasOverride(u.access) && <Small>Ada akses khusus</Small>}
        </>
      )
    },
    {
      title: 'Coin',
      className: 'col-strong',
      render: (_, u) => Number(u.coin_balance ?? 0).toLocaleString('id-ID')
    },
    {
      title: 'Berlaku s/d',
      className: 'col-muted',
      render: (_, u) => (
        <>
          {untilText(u)}
          {u.access?.days_left != null && u.access?.end_date && (
            <Small>{u.access.days_left} hari lagi</Small>
          )}
        </>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, u) => <DataActions what={u.name} onEdit={() => onManage([u.id])} />
    }
  ]
}
