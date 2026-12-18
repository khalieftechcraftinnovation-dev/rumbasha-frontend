import DataTable from '@/shared/admin/components/DataTable'

import planColumns from './PlanColumns'

export default function PlanTable({ onEdit, onDelete, ...props }) {
  return (
    <DataTable
      columns={planColumns({ onEdit, onDelete })}
      // Id langganan dan coin berasal dari dua tabel, jadi jenisnya ikut jadi kunci
      rowKey={(p) => `${p.kind}-${p.id}`}
      {...props}
    />
  )
}
