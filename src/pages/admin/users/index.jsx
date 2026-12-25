import { App } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import { useAuth } from '@/context/AuthContext'
import useFetch from '@/hooks/useFetch'
import { userService } from '@/services'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import UserImportDialog from './components/UserImportDialog'
import { errorText, PER_PAGE, ROLE_LABEL, STATUS_OPTIONS } from './constants'
import UserTable from './tables/UserTable'
import { useAllGradeOptions, useBranchOptions } from './useMasterOptions'

const Wrapper = styled.div`
  .kind-tabs {
    max-width: 640px;
  }
`

export default function Users() {
  const q = useQuery()
  const { user: me } = useAuth()
  const { message } = App.useApp()
  const [importing, setImporting] = useState(false)

  const role = q.get('role')
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const filters = {
    search: q.get('q') || undefined,
    grade_id: q.get('kelas') || undefined,
    branch_id: q.get('cabang') || undefined,
    status: q.get('status') || undefined
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(
    () => userService.list({ ...filters, role: role || undefined, page, per_page: size }),
    [filterKey, role, page, size]
  )
  // Angka tab mengikuti filter, tanpa role
  const counts = useFetch(() => userService.roleCounts(filters), [filterKey])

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

  const remove = async (user) => {
    try {
      await userService.removeMany([user.id])
      message.success(`Akun ${user.name} dihapus.`)
      reload()
    } catch (error) {
      message.error(errorText(error))
    }
  }

  const branches = useBranchOptions()
  const grades = useAllGradeOptions()
  const count = (key) => counts.data?.[key] ?? ''

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Akun siswa, tutor, admin, dan super admin.">
          <Button variant="ghost" onClick={() => setImporting(true)}>
            <Icon name="file-spreadsheet" /> Import Excel
          </Button>
          <Button to="/admin/users/new">
            <Icon name="user-plus" /> Tambah user
          </Button>
        </PageHeader>
        <DataSegment
          className="kind-tabs"
          size="lg"
          value={role || 'semua'}
          items={[
            { key: 'semua', label: `Semua ${count('all')}`, to: q.href({ role: '', hal: '' }) },
            ...Object.entries(ROLE_LABEL).map(([key, label]) => ({
              key,
              label: `${label} ${count(key)}`,
              to: q.href({ role: key, hal: '' })
            }))
          ]}
        />
        <DataToolbar
          placeholder="Cari nama, username, atau email"
          filters={[
            { key: 'kelas', label: 'Kelas', options: grades },
            { key: 'cabang', label: 'Cabang', options: branches.options },
            { key: 'status', label: 'Status', options: STATUS_OPTIONS }
          ]}
        />
        {list.error && (
          <ErrorNote>
            Gagal memuat data user: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={reload}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <UserTable rows={rows} me={me} onDelete={remove} loading={list.loading} />
        <DataPager page={page} pages={pages} size={size} total={total} />
        <UserImportDialog open={importing} onClose={() => setImporting(false)} />
      </Wrapper>
    </Page>
  )
}
