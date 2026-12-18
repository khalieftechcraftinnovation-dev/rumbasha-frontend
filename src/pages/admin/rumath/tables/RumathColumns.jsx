import MathText from '@/components/common/MathText'
import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'
import { LEVEL_TONE } from '@/shared/admin/subjects'
import * as db from '@/shared/store'

export default function rumathColumns({ tab }) {
  return tab === 'video'
    ? [
        { title: 'Judul', className: 'col-strong', render: (_, v) => v.title },
        { title: 'Jenis', render: (_, v) => <DataTag>{v.kind}</DataTag> },
        { title: 'Jenjang', className: 'col-muted', render: (_, v) => v.jenjang },
        { title: 'Urutan', className: 'col-muted', render: (_, v) => v.order },
        { title: 'Durasi', className: 'col-muted', render: (_, v) => v.duration },
        {
          title: 'Ditonton',
          className: 'col-muted',
          render: (_, v) => `${v.views.toLocaleString('id-ID')} ×`
        },
        {
          title: 'Status',
          render: (_, v) => (
            <DataStatus tone={v.status === 'Publish' ? 'success' : 'muted'}>{v.status}</DataStatus>
          )
        },
        {
          title: 'Aksi',
          align: 'right',
          render: (_, v) => (
            <DataActions
              what={`video “${v.title}”`}
              editTo={`/admin/rumath/video/${v.id}`}
              onDelete={() => db.remove('videos', v.id)}
            />
          )
        }
      ]
    : [
        { title: 'Kode', className: 'col-muted', render: (_, s) => s.code },
        { title: 'Soal', render: (_, s) => <MathText text={s.text} /> },
        { title: 'Jenis', render: (_, s) => <DataTag>{s.kind}</DataTag> },
        { title: 'Kunci', className: 'col-strong', render: (_, s) => s.key },
        {
          title: 'Level',
          render: (_, s) => <DataStatus tone={LEVEL_TONE[s.level] ?? 'muted'}>{s.level}</DataStatus>
        },
        {
          title: 'Aksi',
          align: 'right',
          render: (_, s) => (
            <DataActions
              what={`soal ${s.code}`}
              editTo={`/admin/questions/${s.id}`}
              onDelete={() => db.remove('rumathQuestions', s.id)}
            />
          )
        }
      ]
}
