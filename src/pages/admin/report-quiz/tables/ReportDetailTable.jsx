import DataTable from '@/shared/admin/components/DataTable'

import reportDetailColumns from './ReportDetailColumns'

export default function ReportDetailTable(props) {
  return <DataTable columns={reportDetailColumns()} rowKey={(r) => r.student?.id} {...props} />
}
