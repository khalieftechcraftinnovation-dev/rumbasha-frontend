import DataTable from '@/shared/admin/components/DataTable'

import questionColumns from './QuestionColumns'

export default function QuestionTable({ onDelete, ...props }) {
  return <DataTable columns={questionColumns({ onDelete })} minWidth={1240} {...props} />
}
