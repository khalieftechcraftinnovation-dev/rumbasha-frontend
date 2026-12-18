import { App } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { questionService } from '@/services'
import { errorLines, errorText, PER_PAGE, STATUS_OPTIONS } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataPlacementBar, { placementParams } from '@/shared/admin/components/DataPlacementBar'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button, Icon, useQuery } from '@/shared/ui'

import QuestionImportDialog from './components/QuestionImportDialog'
import { DIFFICULTY_OPTIONS, TYPE_LABEL, USED_FOR_LABEL } from './importQuestions'
import QuestionTable from './tables/QuestionTable'

const Wrapper = styled.div`
  .question-tabs {
    margin-bottom: 16px;
    max-width: 860px;
  }
`

const USED_FOR_FILTER = Object.entries(USED_FOR_LABEL).map(([value, label]) => ({ value, label }))

export default function Questions() {
  const q = useQuery()
  const { message } = App.useApp()
  const [importing, setImporting] = useState(false)

  const type = q.get('tipe')
  const page = Math.max(1, Number(q.get('hal')) || 1)
  // Angka tab mengikuti semua filter kecuali tipe
  const filters = {
    search: q.get('q') || undefined,
    difficulty: q.get('level') || undefined,
    used_for: q.get('untuk') || undefined,
    status: q.get('status') || undefined,
    ...placementParams(q)
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(
    () => questionService.list({ ...filters, type: type || undefined, page, per_page: PER_PAGE }),
    [filterKey, type, page]
  )
  const counts = useFetch(() => questionService.typeCounts(filters), [filterKey])

  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / PER_PAGE))

  // Halaman terakhir bisa jadi kosong setelah data dihapus
  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const reload = () => {
    list.refetch()
    counts.refetch()
  }

  const remove = async (row) => {
    try {
      await questionService.removeMany([row.id])
      message.success(`Soal ${row.code} dihapus.`)
      reload()
    } catch (error) {
      message.error(errorLines(error))
    }
  }

  const count = (key) => counts.data?.[key] ?? ''
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Soal untuk Daily Quiz, Uji Kom, Tryout, dan RUMATH.">
          <Button variant="ghost" onClick={() => setImporting(true)}>
            <Icon name="file-spreadsheet" /> Import Excel
          </Button>
          <Button to="/admin/questions/new">
            <Icon name="plus" /> Tambah soal
          </Button>
        </PageHeader>
        <DataSegment
          className="question-tabs"
          size="lg"
          value={type || 'semua'}
          items={[
            { key: 'semua', label: `Semua ${count('all')}`, to: q.href({ tipe: '', hal: '' }) },
            ...Object.entries(TYPE_LABEL).map(([key, label]) => ({
              key,
              label: `${label} ${count(key)}`,
              to: q.href({ tipe: key, hal: '' })
            }))
          ]}
        />
        <DataPlacementBar />
        <DataToolbar
          placeholder="Cari kode atau isi soal"
          filters={[
            { key: 'level', label: 'Level', options: DIFFICULTY_OPTIONS },
            { key: 'untuk', label: 'Dipakai di', options: USED_FOR_FILTER },
            { key: 'status', label: 'Status', options: STATUS_OPTIONS }
          ]}
        />
        {list.error && (
          <ErrorNote>
            Gagal memuat bank soal: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={reload}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <QuestionTable rows={rows} loading={list.loading} onDelete={remove} />
        <DataPager page={page} pages={pages} size={PER_PAGE} total={total} />
        <QuestionImportDialog open={importing} onClose={() => setImporting(false)} />
      </Wrapper>
    </Page>
  )
}
