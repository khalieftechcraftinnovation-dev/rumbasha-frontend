import DataTable from '@/shared/admin/components/DataTable'

import reportQuizColumns from './ReportQuizColumns'

export default function ReportQuizTable(props) {
  return <DataTable columns={reportQuizColumns()} rowKey={(r) => r.quiz_id} {...props} />
}
