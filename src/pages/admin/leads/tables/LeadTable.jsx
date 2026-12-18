import DataTable from '@/shared/admin/components/DataTable'

import leadColumns from './LeadColumns'

export default function LeadTable(props) {
  return <DataTable columns={leadColumns()} {...props} />
}
