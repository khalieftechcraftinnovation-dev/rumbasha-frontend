import { Table } from '@/shared/admin/common'

import reportDetailColumns from './ReportDetailColumns'

export default function ReportDetailTable(props) {
  return <Table columns={reportDetailColumns()} {...props} />
}
