import { Table } from '@/shared/admin/common'

import userColumns from './UserColumns'

export default function UserTable(props) {
  return <Table columns={userColumns()} {...props} />
}
