import DataSegment from '@/shared/admin/components/DataSegment'

import { BOARDS } from '../utils'

/** Judul papan yang sedang dilihat + tab antar papan. Gayanya ada di Wrapper halaman. */
export default function BoardHead({ board, title, sub }) {
  return (
    <div className="ranking-head">
      <div>
        <p className="ranking-title">{title}</p>
        <p className="ranking-sub">{sub}</p>
      </div>
      <DataSegment
        className="ranking-tabs"
        flush
        value={board}
        items={BOARDS.slice(0, 3).map(([key, name]) => ({
          key,
          label: name,
          to: `/admin/leaderboard?papan=${key}`
        }))}
      />
    </div>
  )
}
