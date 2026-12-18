import { Button } from '@/shared/ui'

export default function reportQuizColumns({ head, cells }) {
  return [
    ...head.map((h, i) => ({
      title: h,
      className: i === 1 || i === 4 ? 'col-strong' : 'col-muted',
      render: (_, r) => cells(r)[i]
    })),
    {
      title: 'Aksi',
      align: 'right',
      render: (_, r) => (
        <Button variant="secondary" size="sm" to={`/admin/report-quiz/${r.id}`}>
          Detail
        </Button>
      )
    }
  ]
}
