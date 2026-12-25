// Peringkat Daily Quiz per bulan (total poin semua Daily Quiz yang dikumpulkan) dan penerima hadiah juara.
import dayjs from 'dayjs'
import styled from 'styled-components'

import { DateInput } from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { dailyQuizService, leaderboardService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataTable from '@/shared/admin/components/DataTable'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, useQuery } from '@/shared/ui'

import { useAllGradeOptions, useLevelOptions } from '../../users/useMasterOptions'
import { prizeColumns, rankingColumns } from '../tables/DailyColumns'
import { rupiahCoin } from '../utils'
import BoardHead from './BoardHead'

const PER_PAGE = 10

const Controls = styled.div`
  gap: 12px;
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  .daily-view {
    width: 320px;
  }
  .daily-month {
    width: 170px;
  }
`

const Note = styled.p`
  margin-bottom: 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.subtle};
`

export default function DailyBoard() {
  const q = useQuery()
  const month = q.get('bulan') || dayjs().format('YYYY-MM')
  const prizesView = q.get('lihat') === 'hadiah'
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const levels = useLevelOptions()
  const grades = useAllGradeOptions()
  const levelId = q.get('jenjang') || undefined
  const gradeId = q.get('kelas') || undefined

  const ranking = useFetch(
    () =>
      prizesView
        ? Promise.resolve(null)
        : leaderboardService.dailyQuiz({
            month,
            education_level_id: levelId,
            grade_id: gradeId,
            page,
            per_page: size
          }),
    [prizesView, month, levelId, gradeId, page, size]
  )
  const prizes = useFetch(
    () =>
      prizesView ? dailyQuizService.prizes({ month, grade_id: gradeId }) : Promise.resolve(null),
    [prizesView, month, gradeId]
  )

  const active = prizesView ? prizes : ranking
  // Data peringkat berbentuk { month, entries }, hadiah { distributed_at, prize_coins, awards }
  const entries = ranking.data?.data?.entries ?? []
  const awards = prizes.data?.awards ?? []
  const total = ranking.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))
  const distributed = prizes.data?.distributed_at
  const coins = prizes.data?.prize_coins

  return (
    <>
      <BoardHead
        board="daily"
        title={`Daily Quiz · ${dayjs(`${month}-01`).format('MMMM YYYY')}`}
        sub={
          prizesView
            ? 'Penerima hadiah juara bulanan per kelas'
            : 'Total poin semua Daily Quiz yang dikumpulkan dalam satu bulan (WIB)'
        }
      />
      <Controls>
        <DataSegment
          className="daily-view"
          flush
          value={prizesView ? 'hadiah' : 'peringkat'}
          items={[
            { key: 'peringkat', label: 'Peringkat', to: q.href({ lihat: '', hal: '' }) },
            { key: 'hadiah', label: 'Penerima hadiah', to: q.href({ lihat: 'hadiah', hal: '' }) }
          ]}
        />
        <DateInput
          picker="month"
          className="daily-month"
          aria-label="Bulan"
          allowClear={false}
          value={month}
          max={dayjs().format('YYYY-MM')}
          onChange={(value) => value && q.set({ bulan: value })}
        />
      </Controls>
      <DataToolbar
        hideSearch
        filters={[
          // Hadiah dihitung per kelas, jadi jenjang hanya menyaring peringkat
          ...(prizesView ? [] : [{ key: 'jenjang', label: 'Jenjang', options: levels.options }]),
          { key: 'kelas', label: 'Kelas', options: grades }
        ]}
      />
      {active.error && (
        <ErrorNote>
          Gagal memuat data: {errorText(active.error)}{' '}
          <Button variant="outline" size="sm" onClick={active.refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      )}
      {prizesView ? (
        <>
          {prizes.data && (
            <Note>
              {distributed
                ? `Hadiah dibagikan ${dayjs(distributed).format('D MMM YYYY')}.`
                : 'Hadiah bulan ini belum dibagikan.'}
              {coins &&
                ` Juara 1/2/3: ${[coins.rank_1, coins.rank_2, coins.rank_3].map(rupiahCoin).join(' / ')}.`}
            </Note>
          )}
          <DataTable
            columns={prizeColumns}
            rows={awards}
            loading={prizes.loading}
            rowKey={(r) => `${r.grade?.id}-${r.rank}`}
            empty="Belum ada penerima hadiah di bulan ini."
          />
        </>
      ) : (
        <>
          <DataTable
            columns={rankingColumns}
            rows={entries}
            loading={ranking.loading}
            rowKey={(r) => r.student?.id ?? r.rank}
            empty="Belum ada Daily Quiz yang dikumpulkan di bulan ini."
          />
          <DataPager page={page} pages={pages} size={size} total={total} note={`${total} siswa`} />
        </>
      )}
    </>
  )
}
