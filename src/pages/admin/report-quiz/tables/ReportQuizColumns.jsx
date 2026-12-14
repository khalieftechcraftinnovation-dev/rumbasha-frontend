import { Button } from '@/shared/ui'

export default function reportQuizColumns({ head, cells }) {
  return [
    ...head.map((h, i) => ({
      head: h,
      className: i === 1 || i === 4 ? 'col-strong' : 'col-muted',
      cell: (r) => cells(r)[i]
    })),
    {
      head: 'Aksi',
      headClassName: 'col-right',
      className: 'col-right',
      cell: (r) => (
        <Button variant="secondary" size="sm" to={`/admin/report-quiz/${r.id}`}>
          Detail
        </Button>
      )
    }
  ]
}
