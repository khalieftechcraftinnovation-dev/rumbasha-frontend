import { Table } from '@/shared/admin/common'

import reportQuizColumns from './ReportQuizColumns'

export default function ReportQuizTable({ head, cells, ...props }) {
  return <Table columns={reportQuizColumns({ head, cells })} {...props} />
}
