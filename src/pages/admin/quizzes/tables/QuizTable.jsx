import DataTable from '@/shared/admin/components/DataTable'

import quizColumns from './QuizColumns'

export default function QuizTable({ onDelete, ...props }) {
  return <DataTable columns={quizColumns({ onDelete })} {...props} />
}
