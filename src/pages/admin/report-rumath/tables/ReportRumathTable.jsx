import { Table } from '@/shared/admin/common'

import reportRumathColumns from './ReportRumathColumns'

export default function ReportRumathTable({ head, keys, ...props }) {
  return <Table columns={reportRumathColumns({ head, keys })} {...props} />
}
