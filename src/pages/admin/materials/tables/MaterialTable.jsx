import DataTable from '@/shared/admin/components/DataTable'

import materialColumns from './MaterialColumns'

export default function MaterialTable({ onDelete, ...props }) {
  return <DataTable columns={materialColumns({ onDelete })} {...props} />
}
