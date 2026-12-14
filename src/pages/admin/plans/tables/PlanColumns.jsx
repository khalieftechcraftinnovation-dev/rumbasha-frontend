import styled from 'styled-components'

import { RowActions, Tag } from '@/shared/admin/common'
import * as db from '@/shared/store'
import { Status } from '@/shared/ui'

import { rupiah } from '../utils'

const Featured = styled.span`
  border-radius: 8px;
  padding-inline: 6px;
  padding-block: 2px;
  margin-left: 4px;
  font-size: 11px;
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.accentInk};
`

export default function planColumns({ setEditing }) {
  return [
    {
      head: 'Nama paket',
      className: 'col-strong',
      cell: (p) => (
        <>
          {p.name}
          {p.highlight && <Featured>Unggulan</Featured>}
        </>
      )
    },
    { head: 'Jenis', cell: (p) => <Tag>{p.kind === 'coin' ? 'Coin' : 'Langganan'}</Tag> },
    {
      head: 'Harga',
      className: 'col-nowrap',
      cell: (p) => `${rupiah(p.price)}${p.kind === 'coin' ? '' : ' / bln'}`
    },
    {
      head: 'Isi',
      className: 'col-clamp col-muted',
      cell: (p) =>
        p.kind === 'coin'
          ? `${p.coin.toLocaleString('id-ID')} coin`
          : p.features.slice(0, 2).join(', ')
    },
    { head: 'Pengguna', cell: (p) => p.users || '—' },
    {
      head: 'Status',
      cell: (p) => (
        <Status tone={p.active ? 'success' : 'muted'}>{p.active ? 'Aktif' : 'Nonaktif'}</Status>
      )
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (p) => (
        <RowActions
          what={`paket ${p.name}`}
          onEdit={() => setEditing(p)}
          onDelete={() => db.remove('planList', p.id)}
        />
      )
    }
  ]
}
