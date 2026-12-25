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
import useConfirmDelete from '@/shared/admin/components/useConfirmDelete'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import QuestionImportDialog from './components/QuestionImportDialog'
import { DIFFICULTY_OPTIONS, TYPE_LABEL, USED_FOR_LABEL } from './importQuestions'
import QuestionTable from './tables/QuestionTable'

// Backend menghapus maksimal 100 soal sekali jalan
const MAX_DELETE = 100

const Wrapper = styled.div`
  .question-tabs {
    max-width: 860px;
  }
  .bulk-bar {
    border-radius: 16px;
    gap: 8px;
    padding-inline: 16px;
    padding-block: 10px;
    margin-bottom: 12px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    flex-wrap: wrap;
    align-items: center;
  }
  .bulk-count {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bulk-actions {
    gap: 4px;
    margin-left: auto;
    display: flex;
  }
`

const USED_FOR_FILTER = Object.entries(USED_FOR_LABEL).map(([value, label]) => ({ value, label }))

export default function Questions() {
  const q = useQuery()
  const { message } = App.useApp()
  const confirmDelete = useConfirmDelete()
  const [importing, setImporting] = useState(false)
  // Soal terpilih (tetap tersimpan saat pindah halaman)
  const [selected, setSelected] = useState(() => new Set())

  const type = q.get('tipe')
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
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
    () => questionService.list({ ...filters, type: type || undefined, page, per_page: size }),
    [filterKey, type, page, size]
  )
  const counts = useFetch(() => questionService.typeCounts(filters), [filterKey])

  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  // Halaman terakhir bisa jadi kosong setelah data dihapus
  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const reload = () => {
    list.refetch()
    counts.refetch()
  }

  // Hapus semua-atau-tidak-sama-sekali: satu id yang gagal membatalkan semuanya
  const removeIds = async (ids, done) => {
    try {
      await questionService.removeMany(ids)
      message.success(done)
      setSelected((old) => new Set([...old].filter((id) => !ids.includes(id))))
      reload()
    } catch (error) {
      message.error(errorLines(error))
    }
  }
  const remove = (row) => removeIds([row.id], `Soal ${row.code} dihapus.`)
  const removeSelected = () => {
    const ids = [...selected]
    if (ids.length > MAX_DELETE) {
      message.warning(`Maksimal ${MAX_DELETE} soal sekali hapus. Kurangi pilihan Anda.`)
      return
    }
    confirmDelete({
      what: `${ids.length} soal`,
      onOk: () => removeIds(ids, `${ids.length} soal dihapus.`)
    })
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
        {selected.size > 0 && (
          <div className="bulk-bar">
            <span className="bulk-count">{selected.size} dipilih</span>
            <div className="bulk-actions">
              <Button variant="ghost" size="sm" onClick={removeSelected}>
                <Icon name="trash" /> Hapus
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
                Batal
              </Button>
            </div>
          </div>
        )}
        <QuestionTable
          rows={rows}
          loading={list.loading}
          onDelete={remove}
          select={{ ids: selected, onChange: setSelected }}
        />
        <DataPager page={page} pages={pages} size={size} total={total} selected={selected.size} />
        <QuestionImportDialog open={importing} onClose={() => setImporting(false)} />
      </Wrapper>
    </Page>
  )
}
