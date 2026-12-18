import styled from 'styled-components'

import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'

import { KINDS } from '../constants'
import { contentText, priceText } from '../utils'

const Featured = styled.span`
  border-radius: 8px;
  padding-inline: 6px;
  padding-block: 2px;
  margin-left: 4px;
  font-size: 11px;
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.accentInk};
`

export default function planColumns({ onEdit, onDelete }) {
  return [
    {
      title: 'Nama paket',
      className: 'col-strong',
      render: (_, p) => (
        <>
          {p.name}
          {p.is_featured && <Featured>Unggulan</Featured>}
        </>
      )
    },
    { title: 'Jenis', render: (_, p) => <DataTag>{KINDS[p.kind].label}</DataTag> },
    { title: 'Harga', className: 'col-nowrap', render: (_, p) => priceText(p) },
    { title: 'Isi', className: 'col-clamp col-muted', render: (_, p) => contentText(p) },
    {
      title: 'Sasaran',
      className: 'col-muted',
      render: (_, p) => (p.kind === 'coin' ? '—' : (p.education_level?.name ?? 'Semua jenjang'))
    },
    {
      title: 'Pengguna',
      render: (_, p) => (p.kind === 'coin' ? '—' : p.active_students || '—')
    },
    {
      title: 'Status',
      render: (_, p) => (
        <DataStatus tone={p.status === 'active' ? 'success' : 'muted'}>
          {p.status === 'active' ? 'Aktif' : 'Nonaktif'}
        </DataStatus>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, p) => (
        <DataActions
          what={`paket ${p.name}`}
          onEdit={() => onEdit(p)}
          onDelete={() => onDelete(p)}
        />
      )
    }
  ]
}
