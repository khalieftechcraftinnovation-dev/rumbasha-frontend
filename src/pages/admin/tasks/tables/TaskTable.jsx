import { Table } from '@/shared/admin/common'

import taskColumns from './TaskColumns'

export default function TaskTable(props) {
  return <Table columns={taskColumns()} {...props} />
}
