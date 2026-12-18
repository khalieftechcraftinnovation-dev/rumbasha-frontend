import DataTable from '@/shared/admin/components/DataTable'

import coinColumns from './CoinColumns'

export default function CoinTable({ onManage, ...props }) {
  return <DataTable columns={coinColumns({ onManage })} {...props} />
}
