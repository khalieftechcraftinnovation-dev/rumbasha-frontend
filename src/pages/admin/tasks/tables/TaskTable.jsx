import DataTable from '@/shared/admin/components/DataTable'

import taskColumns from './TaskColumns'

export default function TaskTable({ canToggle, busyId, onToggle, ...props }) {
  return <DataTable columns={taskColumns({ canToggle, busyId, onToggle })} {...props} />
}
