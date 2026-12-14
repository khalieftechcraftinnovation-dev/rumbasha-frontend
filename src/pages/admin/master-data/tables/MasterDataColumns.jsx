import { RowActions, Tag } from '@/shared/admin/common'
import * as db from '@/shared/store'
import { Status } from '@/shared/ui'

export default function masterDataColumns({ setEditing }) {
  return [
    { head: 'Nama', className: 'col-strong', cell: (m) => m.name },
    { head: 'Tipe', cell: (m) => <Tag>{m.type}</Tag> },
    { head: 'Induk', className: 'col-muted', cell: (m) => m.parent || '—' },
    { head: 'Isi', className: 'col-muted', cell: (m) => m.content || '—' },
    {
      head: 'Status',
      cell: (m) => <Status tone={m.status === 'Aktif' ? 'success' : 'muted'}>{m.status}</Status>
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (m) => (
        <RowActions
          what={`“${m.name}”`}
          onEdit={() => setEditing(m)}
          onDelete={() => db.remove('master', m.id)}
        />
      )
    }
  ]
}
