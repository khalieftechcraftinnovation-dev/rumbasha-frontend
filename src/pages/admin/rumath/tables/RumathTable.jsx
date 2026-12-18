import DataTable from '@/shared/admin/components/DataTable'

import rumathColumns from './RumathColumns'

export default function RumathTable({ tab, ...props }) {
  return <DataTable columns={rumathColumns({ tab })} {...props} />
}
