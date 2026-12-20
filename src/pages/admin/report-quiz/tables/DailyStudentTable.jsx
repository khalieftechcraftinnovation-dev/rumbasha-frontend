import DataTable from '@/shared/admin/components/DataTable'

import dailyStudentColumns from './DailyStudentColumns'

export default function DailyStudentTable({ search, ...props }) {
  return (
    <DataTable
      columns={dailyStudentColumns({ search })}
      rowKey={(r) => r.student?.id}
      minWidth={900}
      {...props}
    />
  )
}
