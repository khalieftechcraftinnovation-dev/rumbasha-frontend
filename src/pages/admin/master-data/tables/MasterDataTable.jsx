import DataTable from '@/shared/admin/components/DataTable'

import masterDataColumns from './MasterDataColumns'

export default function MasterDataTable({ onEdit, onDelete, ...props }) {
  return <DataTable columns={masterDataColumns({ onEdit, onDelete })} {...props} />
}
