import DataTable from '@/shared/admin/components/DataTable'

import reportQuizColumns from './ReportQuizColumns'

export default function ReportQuizTable({ head, cells, ...props }) {
  return <DataTable columns={reportQuizColumns({ head, cells })} {...props} />
}
