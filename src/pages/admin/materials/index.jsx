import { App } from 'antd'
import { useEffect } from 'react'

import useFetch from '@/hooks/useFetch'
import { learningModuleService } from '@/services'
import { errorLines, errorText, PER_PAGE } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataPlacementBar, { placementParams } from '@/shared/admin/components/DataPlacementBar'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import { STATUS_FILTER } from './constants'
import MaterialTable from './tables/MaterialTable'

// Modul hanya dikelompokkan sampai bab, jadi filter subbab dan topik tidak dipakai
const DEPTH = 5

export default function Materials() {
  const q = useQuery()
  const { message } = App.useApp()
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const { education_level_id, grade_id, subject_id, subject_field_id, chapter_id } =
    placementParams(q)
  const filters = {
    search: q.get('q') || undefined,
    status: q.get('status') || undefined,
    education_level_id,
    grade_id,
    subject_id,
    subject_field_id,
    chapter_id
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(
    () => learningModuleService.list({ ...filters, page, per_page: size }),
    [filterKey, page, size]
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
      await learningModuleService.removeMany([row.id])
      message.success(`Materi “${row.name}” dihapus.`)
      list.refetch()
    } catch (error) {
      message.error(errorLines(error))
    }
  }

  return (
    <Page>
      <PageHeader desc="PDF yang tampil di menu Modul siswa.">
        <Button to="/admin/materials/new">
          <Icon name="plus" /> Tambah materi
        </Button>
      </PageHeader>
      <DataPlacementBar depth={DEPTH} />
      <DataToolbar
        placeholder="Cari judul PDF"
        filters={[{ key: 'status', label: 'Status', options: STATUS_FILTER }]}
      />
      {list.error && (
        <ErrorNote>
          Gagal memuat materi: {errorText(list.error)}{' '}
          <Button variant="outline" size="sm" onClick={list.refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      )}
      <MaterialTable rows={rows} loading={list.loading} onDelete={remove} />
      <DataPager page={page} pages={pages} size={size} total={total} />
    </Page>
  )
}
