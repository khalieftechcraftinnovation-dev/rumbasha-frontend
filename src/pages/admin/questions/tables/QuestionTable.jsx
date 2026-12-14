import { Table } from '@/shared/admin/common'

import questionColumns from './QuestionColumns'

export default function QuestionTable(props) {
  return <Table columns={questionColumns()} {...props} />
}
