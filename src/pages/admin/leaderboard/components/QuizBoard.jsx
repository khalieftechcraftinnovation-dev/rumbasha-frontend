// Papan Uji Kom dan Tryout: backend menyediakan 1 leaderboard per quiz (tidak digabung),
// jadi admin memilih quiz dulu lalu melihat peringkatnya.
import { App, Select } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { leaderboardService, quizService } from '@/services'
import { errorLines, errorText } from '@/shared/admin/apiHelpers'
import { downloadCsv } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataTable from '@/shared/admin/components/DataTable'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import { fromWib } from '../../quizzes/constants'
import { fetchAllRows } from '../../report-quiz/constants'
import { QUIZ_EXPORT_HEAD, quizColumns, quizExportRow } from '../tables/QuizColumns'
import { BOARDS, rupiahCoin } from '../utils'
import BoardHead from './BoardHead'

const PER_PAGE = 10
const QUIZ_LIMIT = 50
const API_TYPE = { ujikom: 'uji_kom', tryout: 'tryout' }

const Controls = styled.div`
  gap: 12px;
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  .quiz-select {
    width: 420px;
    max-width: 100%;
  }
`

const Note = styled.p`
  margin-bottom: 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.subtle};
`

const optionOf = (z) => ({
  value: z.id,
  label: `${z.name}${z.start_at ? ` · ${fromWib(z.start_at).format('D MMM YYYY')}` : ''}`
})

export default function QuizBoard({ board }) {
  const q = useQuery()
  const { message } = App.useApp()
  const label = BOARDS.find(([k]) => k === board)[1]
  const type = API_TYPE[board]
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const picked = q.get('quiz')

  const [term, setTerm] = useState('')
  const [query, setQuery] = useState('')
  const [exporting, setExporting] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setQuery(term.trim()), 350)
    return () => clearTimeout(id)
  }, [term])

  // Tanpa pilihan, tampilkan quiz pertama dari daftar tanpa pencarian (terbaru dulu)
  const all = useFetch(
    () => quizService.list({ type, status: 'published', per_page: QUIZ_LIMIT }),
    [type]
  )
  // Hasil ditandai dengan query-nya: hasil pencarian sebelumnya tidak boleh tampil sebagai hasil baru
  const found = useFetch(async () => {
    const res = query
      ? await quizService.list({ type, status: 'published', search: query, per_page: QUIZ_LIMIT })
      : null
    return { query, res }
  }, [type, query])
  const foundRes = found.data?.query === query ? found.data.res : null
  const quizId = picked || all.data?.data?.[0]?.id
  const options = ((query ? foundRes : all.data)?.data ?? []).map(optionOf)

  const ranking = useFetch(
    () =>
      quizId ? leaderboardService.quiz(quizId, { page, per_page: size }) : Promise.resolve(null),
    [quizId, page, size]
  )
  // Data berbentuk { quiz, entries }; quiz memuat hadiah juara dan status pembagiannya
  const quiz = ranking.data?.data?.quiz
  const entries = ranking.data?.data?.entries ?? []
  const total = ranking.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))
  const coins = quiz?.prize_coins
  const distributed = quiz?.prizes_distributed_at

  // Quiz terpilih dari URL bisa di luar 50 teratas; tetap tampil dengan namanya
  const selectOptions = options.some((o) => o.value === quizId)
    ? options
    : quizId
      ? [{ value: quizId, label: quiz?.name ?? 'Memuat…' }, ...options]
      : options

  const exportCsv = async () => {
    setExporting(true)
    try {
      const rows = await fetchAllRows(async (p, per) => {
        const r = await leaderboardService.quiz(quizId, { page: p, per_page: per })
        return { rows: r.data?.entries ?? [], total: r.meta?.total }
      })
      downloadCsv(`leaderboard-${board}-${quizId}.csv`, QUIZ_EXPORT_HEAD, rows.map(quizExportRow))
    } catch (error) {
      message.error(errorLines(error))
    } finally {
      setExporting(false)
    }
  }

  const empty = !all.loading && !all.error && !quizId
  const notFound = ranking.error?.status === 404

  return (
    <>
      <BoardHead
        board={board}
        title={quiz ? `${label} · ${quiz.name}` : label}
        sub="Peringkat dari point tertinggi, lalu waktu tersingkat. Satu quiz satu papan."
      />
      <Controls>
        <Select
          className="quiz-select"
          showSearch
          filterOption={false}
          allowClear={false}
          placeholder={`Pilih quiz ${label}`}
          aria-label={`Quiz ${label}`}
          value={quizId}
          options={selectOptions}
          loading={all.loading || found.loading}
          onSearch={setTerm}
          onChange={(id) => q.set({ quiz: id })}
          notFoundContent={`Tidak ada quiz ${label} yang cocok.`}
        />
        <Button variant="ghost" disabled={!quizId || exporting} onClick={exportCsv}>
          <Icon name="download" /> {exporting ? 'Menyiapkan…' : 'Export'}
        </Button>
      </Controls>
      {all.error && (
        <ErrorNote>
          Gagal memuat daftar quiz: {errorText(all.error)}{' '}
          <Button variant="outline" size="sm" onClick={all.refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      )}
      {ranking.error && (
        <ErrorNote>
          {notFound
            ? 'Quiz tidak ditemukan.'
            : `Gagal memuat peringkat: ${errorText(ranking.error)}`}{' '}
          {!notFound && (
            <Button variant="outline" size="sm" onClick={ranking.refetch}>
              Coba lagi
            </Button>
          )}
        </ErrorNote>
      )}
      {quiz && (
        <Note>
          {distributed
            ? `Hadiah dibagikan ${dayjs(distributed).format('D MMM YYYY')}.`
            : 'Hadiah belum dibagikan (otomatis pukul 23:59 WIB setelah event selesai).'}
          {coins &&
            ` Juara 1/2/3: ${[coins.rank_1, coins.rank_2, coins.rank_3].map(rupiahCoin).join(' / ')}.`}
        </Note>
      )}
      {empty ? (
        <p className="ranking-sub">Belum ada quiz {label} yang dipublish.</p>
      ) : (
        <>
          <DataTable
            columns={quizColumns}
            rows={entries}
            loading={ranking.loading || all.loading}
            rowKey={(r) => r.student?.id ?? r.rank}
            empty="Belum ada siswa yang mengumpulkan quiz ini."
          />
          <DataPager
            page={page}
            pages={pages}
            size={size}
            total={total}
            note={`${total} peserta`}
          />
        </>
      )}
    </>
  )
}
