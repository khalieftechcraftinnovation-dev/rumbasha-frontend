import { Table } from '@/shared/admin/common'

import leaderboardColumns from './LeaderboardColumns'

export default function LeaderboardTable({ board, setFix, ...props }) {
  return <Table columns={leaderboardColumns({ board, setFix })} {...props} />
}
