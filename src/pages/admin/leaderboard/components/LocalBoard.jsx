// Papan Uji Kom dan Tryout: masih memakai data lokal sampai menu Quiz tersambung ke backend
// (backend menyediakan peringkat per quiz, bukan papan gabungan).
import { downloadCsv, match, usePaged } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Icon, useQuery } from '@/shared/ui'

import LeaderboardTable from '../tables/LeaderboardTable'
import { BOARDS } from '../utils'
import BoardHead from './BoardHead'

export default function LocalBoard({ board }) {
  const q = useQuery()
  const boards = db.useDb('leaderboard')
  const rules = db.useDb('leaderboardRules')
  const label = BOARDS.find(([k]) => k === board)[1]
  const top = rules.find((r) => r.title.endsWith(label))?.values.top ?? 10
  const rows = [...boards[board]]
    .sort((a, b) => b.score - a.score)
    .map((r, i) => ({ ...r, rank: i + 1 }))
  const filtered = rows.filter(
    (r) => match(r.name, q.get('q')) && (!q.get('sekolah') || r.school === q.get('sekolah'))
  )
  const paged = usePaged(filtered, 15)
  const toolbar = prop('/admin/leaderboard', 'Toolbar')

  return (
    <>
      <BoardHead
        board={board}
        title={`${label} · semua waktu`}
        sub={`${rows.length} siswa · ${top} tampil di aplikasi`}
      />
      <DataToolbar
        placeholder={toolbar.placeholder}
        filters={toolbar.filters}
        right={
          <Button
            variant="ghost"
            onClick={() =>
              downloadCsv(
                `leaderboard-${board}.csv`,
                ['Peringkat', 'Siswa', 'Asal sekolah', 'Poin'],
                filtered.map((r) => [r.rank, r.name, r.school, r.score])
              )
            }
          >
            <Icon name="download" /> Export
          </Button>
        }
      />
      <LeaderboardTable rows={paged.rows} board={board} />
      <DataPager {...paged} />
    </>
  )
}
