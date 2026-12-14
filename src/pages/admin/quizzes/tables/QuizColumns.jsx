import { RowActions, Tag } from '@/shared/admin/common'
import * as db from '@/shared/store'
import { Status } from '@/shared/ui'

import CodeCell from '../components/CodeCell'

const STATUS_TONE = { Publish: 'success', Draft: 'muted', Selesai: 'muted' }

export default function quizColumns() {
  return [
    { head: 'Nama quiz', className: 'col-name col-strong', cell: (z) => z.name },
    { head: 'Tipe', cell: (z) => <Tag>{z.type}</Tag> },
    { head: 'Mapel', className: 'col-muted', cell: (z) => z.mapel },
    { head: 'Jenjang', className: 'col-muted', cell: (z) => z.jenjang },
    {
      head: 'Isi',
      className: 'col-nowrap col-muted',
      cell: (z) => `${z.count} soal · ${z.minutes} mnt`
    },
    { head: 'Kode akses', cell: (z) => <CodeCell quiz={z} /> },
    {
      head: 'Status',
      cell: (z) => <Status tone={STATUS_TONE[z.status] ?? 'muted'}>{z.status}</Status>
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (z) => (
        <RowActions
          what={`quiz “${z.name}”`}
          editTo={`/admin/quizzes/${z.id}`}
          onDelete={() => db.remove('quizzes', z.id)}
        />
      )
    }
  ]
}
