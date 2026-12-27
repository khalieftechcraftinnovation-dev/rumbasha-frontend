import DataTable from '@/shared/admin/components/DataTable'

import resetColumns from './ResetColumns'

export default function ResetTable({ onResolve, onReject, ...props }) {
  return (
    <DataTable
      columns={resetColumns({ onResolve, onReject })}
      empty="Tidak ada permintaan."
      minWidth={900}
      {...props}
    />
  )
}
