import { App } from 'antd'
import { useEffect } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { quizService } from '@/services'
import { errorLines, errorText, PER_PAGE } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataPlacementBar, { placementParams } from '@/shared/admin/components/DataPlacementBar'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import { KIND_LABEL, PUBLISH_OPTIONS, SCHEDULE_OPTIONS } from './constants'
import QuizTable from './tables/QuizTable'

const Wrapper = styled.div`
  .kind-tabs {
    max-width: 600px;
  }
`

export default function Quizzes() {
  const q = useQuery()
  const { message } = App.useApp()

  const type = q.get('tipe')
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const filters = {
    search: q.get('q') || undefined,
    status: q.get('status') || undefined,
    schedule_status: q.get('jadwal') || undefined,
    ...placementParams(q)
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(
    () => quizService.list({ ...filters, type: type || undefined, page, per_page: size }),
    [filterKey, type, page, size]
  )

  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  // Halaman terakhir bisa jadi kosong setelah data dihapus
  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const remove = async (row) => {
    try {
      await quizService.removeMany([row.id])
      message.success(`Quiz “${row.name}” dihapus.`)
      list.refetch()
    } catch (error) {
      message.error(errorLines(error))
    }
  }

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Rakit paket soal dan atur jadwal. Uji Kom dan Tryout butuh kode akses.">
          <Button to="/admin/quizzes/new">
            <Icon name="plus" /> Buat quiz
          </Button>
        </PageHeader>
        <DataSegment
          className="kind-tabs"
          size="lg"
          value={type || 'semua'}
          items={[
            { key: 'semua', label: 'Semua', to: q.href({ tipe: '', hal: '' }) },
            ...Object.entries(KIND_LABEL).map(([key, label]) => ({
              key,
              label,
              to: q.href({ tipe: key, hal: '' })
            }))
          ]}
        />
        <DataPlacementBar depth={3} />
        <DataToolbar
          placeholder="Cari nama quiz"
          filters={[
            { key: 'jadwal', label: 'Jadwal', options: SCHEDULE_OPTIONS },
            { key: 'status', label: 'Status', options: PUBLISH_OPTIONS }
          ]}
        />
        {list.error && (
          <ErrorNote>
            Gagal memuat quiz: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={list.refetch}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <QuizTable rows={rows} loading={list.loading} onDelete={remove} />
        <DataPager page={page} pages={pages} size={size} total={total} />
      </Wrapper>
    </Page>
  )
}
