import { Table } from '@/shared/admin/common'

import masterDataColumns from './MasterDataColumns'

export default function MasterDataTable({ setEditing, ...props }) {
  return <Table columns={masterDataColumns({ setEditing })} {...props} />
}
