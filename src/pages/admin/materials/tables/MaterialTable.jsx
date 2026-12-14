import { Table } from '@/shared/admin/common'

import materialColumns from './MaterialColumns'

export default function MaterialTable(props) {
  return <Table columns={materialColumns()} {...props} />
}
