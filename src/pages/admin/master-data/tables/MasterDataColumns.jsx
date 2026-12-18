import styled from 'styled-components'

import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'

import { parentName, usageText } from '../constants'

const Name = styled.span`
  .md-name {
    display: block;
    font-weight: 600;
  }
  .md-code {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

// Kelas dan bidang materi punya letak sendiri (jenjang / kelas) yang berguna sebagai pembeda.
const placeOf = (row) =>
  [row.education_level?.name, row.grade?.name].filter(Boolean).join(' · ') || parentName(row)

export default function masterDataColumns({ onEdit, onDelete }) {
  return [
    {
      title: 'Nama',
      render: (_, m) => (
        <Name>
          <span className="md-name">{m.name}</span>
          {m.code && <span className="md-code">{m.code}</span>}
        </Name>
      )
    },
    {
      title: 'Tipe',
      render: (_, m) => (
        <>
          <DataTag>{m.type_label}</DataTag>
          {m.is_system && <DataTag>Sistem</DataTag>}
        </>
      )
    },
    { title: 'Induk / letak', className: 'col-muted', render: (_, m) => placeOf(m) || '—' },
    { title: 'Isi', className: 'col-muted', render: (_, m) => usageText(m.usage) },
    {
      title: 'Status',
      render: (_, m) => (
        <DataStatus tone={m.status === 'active' ? 'success' : 'muted'}>
          {m.status === 'active' ? 'Aktif' : 'Nonaktif'}
        </DataStatus>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, m) => (
        <DataActions
          what={`“${m.name}”`}
          onEdit={() => onEdit(m)}
          // Data sistem atau yang masih dipakai tidak bisa dihapus (aturan backend)
          onDelete={m.can_delete ? () => onDelete(m) : undefined}
        />
      )
    }
  ]
}
