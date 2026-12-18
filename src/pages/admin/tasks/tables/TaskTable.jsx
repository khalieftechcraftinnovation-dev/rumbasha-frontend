import DataTable from '@/shared/admin/components/DataTable'

import taskColumns from './TaskColumns'

export default function TaskTable(props) {
  return <DataTable columns={taskColumns()} {...props} />
}
