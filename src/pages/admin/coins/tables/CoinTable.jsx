import { Table } from '@/shared/admin/common'

import coinColumns from './CoinColumns'

export default function CoinTable({ open, ...props }) {
  return <Table columns={coinColumns({ open })} {...props} />
}
