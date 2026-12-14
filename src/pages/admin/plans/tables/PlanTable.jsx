import { Table } from '@/shared/admin/common'

import planColumns from './PlanColumns'

export default function PlanTable({ setEditing, ...props }) {
  return <Table columns={planColumns({ setEditing })} {...props} />
}
