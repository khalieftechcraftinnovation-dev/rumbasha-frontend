import DataTable from '@/shared/admin/components/DataTable'

import userColumns from './UserColumns'

export default function UserTable({ me, onDelete, ...props }) {
  return <DataTable columns={userColumns({ me, onDelete })} {...props} />
}
