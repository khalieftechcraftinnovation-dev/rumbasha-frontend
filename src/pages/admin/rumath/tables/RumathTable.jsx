import { Table } from '@/shared/admin/common'

import rumathColumns from './RumathColumns'

export default function RumathTable({ tab, ...props }) {
  return <Table columns={rumathColumns({ tab })} {...props} />
}
