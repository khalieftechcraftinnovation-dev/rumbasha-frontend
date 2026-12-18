import DataTable from '@/shared/admin/components/DataTable'

import reportRumathColumns from './ReportRumathColumns'

export default function ReportRumathTable({ head, keys, ...props }) {
  return <DataTable columns={reportRumathColumns({ head, keys })} {...props} />
}
