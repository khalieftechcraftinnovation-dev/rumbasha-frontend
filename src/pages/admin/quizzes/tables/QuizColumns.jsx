import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'

import CodeCell from '../components/CodeCell'
import { fromWib, KIND_LABEL, SCHEDULE_LABEL } from '../constants'

// Draf tidak punya status jadwal yang berarti; quiz publish mengikuti jadwalnya.
const statusOf = (z) =>
  z.status === 'draft'
    ? { label: 'Draf', tone: 'muted' }
    : {
        label: SCHEDULE_LABEL[z.schedule_status] ?? 'Publish',
        tone: z.schedule_status === 'finished' ? 'muted' : 'success'
      }

const when = (iso) => fromWib(iso)?.format('DD MMM YYYY HH:mm') ?? '—'

export default function quizColumns({ onDelete }) {
  return [
    { title: 'Nama quiz', className: 'col-name col-strong', render: (_, z) => z.name },
    { title: 'Tipe', render: (_, z) => <DataTag>{KIND_LABEL[z.type] ?? z.type}</DataTag> },
    {
      title: 'Mapel',
      className: 'col-muted',
      render: (_, z) => z.placement?.subject?.name ?? '—'
    },
    {
      title: 'Jenjang',
      className: 'col-muted col-nowrap',
      render: (_, z) =>
        [z.placement?.education_level?.name, z.placement?.grade?.name]
          .filter(Boolean)
          .join(' · ') || '—'
    },
    {
      title: 'Isi',
      className: 'col-nowrap col-muted',
      render: (_, z) => `${z.total_questions} soal · ${z.duration_minutes} mnt`
    },
    {
      title: 'Jadwal',
      className: 'col-nowrap col-muted',
      render: (_, z) => when(z.start_at)
    },
    { title: 'Kode akses', render: (_, z) => <CodeCell quiz={z} /> },
    {
      title: 'Status',
      render: (_, z) => {
        const s = statusOf(z)
        return <DataStatus tone={s.tone}>{s.label}</DataStatus>
      }
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, z) => (
        <DataActions
          what={`quiz “${z.name}”`}
          editTo={`/admin/quizzes/${z.id}`}
          onDelete={() => onDelete(z)}
        />
      )
    }
  ]
}
