import MathText from '@/components/common/MathText'
import { RowActions, Tag } from '@/shared/admin/common'
import { LEVEL_TONE } from '@/shared/admin/subjects'
import * as db from '@/shared/store'
import { Status } from '@/shared/ui'

export default function rumathColumns({ tab }) {
  return tab === 'video'
    ? [
        { head: 'Judul', className: 'col-strong', cell: (v) => v.title },
        { head: 'Jenis', cell: (v) => <Tag>{v.kind}</Tag> },
        { head: 'Jenjang', className: 'col-muted', cell: (v) => v.jenjang },
        { head: 'Urutan', className: 'col-muted', cell: (v) => v.order },
        { head: 'Durasi', className: 'col-muted', cell: (v) => v.duration },
        {
          head: 'Ditonton',
          className: 'col-muted',
          cell: (v) => `${v.views.toLocaleString('id-ID')} ×`
        },
        {
          head: 'Status',
          cell: (v) => (
            <Status tone={v.status === 'Publish' ? 'success' : 'muted'}>{v.status}</Status>
          )
        },
        {
          head: 'Aksi',
          headClassName: 'col-right',
          cell: (v) => (
            <RowActions
              what={`video “${v.title}”`}
              editTo={`/admin/rumath/video/${v.id}`}
              onDelete={() => db.remove('videos', v.id)}
            />
          )
        }
      ]
    : [
        { head: 'Kode', className: 'col-muted', cell: (s) => s.code },
        { head: 'Soal', cell: (s) => <MathText text={s.text} /> },
        { head: 'Jenis', cell: (s) => <Tag>{s.kind}</Tag> },
        { head: 'Kunci', className: 'col-strong', cell: (s) => s.key },
        {
          head: 'Level',
          cell: (s) => <Status tone={LEVEL_TONE[s.level] ?? 'muted'}>{s.level}</Status>
        },
        {
          head: 'Aksi',
          headClassName: 'col-right',
          cell: (s) => (
            <RowActions
              what={`soal ${s.code}`}
              editTo={`/admin/questions/${s.id}`}
              onDelete={() => db.remove('rumathQuestions', s.id)}
            />
          )
        }
      ]
}
