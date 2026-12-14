import { Table } from '@/shared/admin/common'

import quizColumns from './QuizColumns'

export default function QuizTable(props) {
  return <Table columns={quizColumns()} {...props} />
}
