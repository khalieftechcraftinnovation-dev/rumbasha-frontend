import { Table } from '@/shared/admin/common'

import leadColumns from './LeadColumns'

export default function LeadTable(props) {
  return <Table columns={leadColumns()} {...props} />
}
