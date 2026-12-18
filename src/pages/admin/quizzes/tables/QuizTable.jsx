import DataTable from '@/shared/admin/components/DataTable'

import quizColumns from './QuizColumns'

export default function QuizTable(props) {
  return <DataTable columns={quizColumns()} {...props} />
}
