import DataTable from '@/shared/admin/components/DataTable'

import leaderboardColumns from './LeaderboardColumns'

export default function LeaderboardTable({ board, ...props }) {
  return <DataTable columns={leaderboardColumns({ board })} {...props} />
}
