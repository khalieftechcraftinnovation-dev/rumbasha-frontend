import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'
import * as db from '@/shared/store'

import CodeCell from '../components/CodeCell'

const STATUS_TONE = { Publish: 'success', Draft: 'muted', Selesai: 'muted' }

export default function quizColumns() {
  return [
    { title: 'Nama quiz', className: 'col-name col-strong', render: (_, z) => z.name },
    { title: 'Tipe', render: (_, z) => <DataTag>{z.type}</DataTag> },
    { title: 'Mapel', className: 'col-muted', render: (_, z) => z.mapel },
    { title: 'Jenjang', className: 'col-muted', render: (_, z) => z.jenjang },
    {
      title: 'Isi',
      className: 'col-nowrap col-muted',
      render: (_, z) => `${z.count} soal · ${z.minutes} mnt`
    },
    { title: 'Kode akses', render: (_, z) => <CodeCell quiz={z} /> },
    {
      title: 'Status',
      render: (_, z) => <DataStatus tone={STATUS_TONE[z.status] ?? 'muted'}>{z.status}</DataStatus>
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, z) => (
        <DataActions
          what={`quiz “${z.name}”`}
          editTo={`/admin/quizzes/${z.id}`}
          onDelete={() => db.remove('quizzes', z.id)}
        />
      )
    }
  ]
}
