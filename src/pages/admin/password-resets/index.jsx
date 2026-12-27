import { useEffect, useState } from 'react'

import useFetch from '@/hooks/useFetch'
import { passwordResetService } from '@/services'
import { errorText, PER_PAGE } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { notifyResetChanged } from '@/shared/admin/passwordResets'
import { Button, useQuery } from '@/shared/ui'

import ProcessDialog from './components/ProcessDialog'
import { STATUSES } from './constants'
import ResetTable from './tables/ResetTable'

export default function PasswordResets() {
  const q = useQuery()
  const [target, setTarget] = useState(null) // { request, action }

  const status = q.get('status') in STATUSES ? q.get('status') : 'all'
  const search = q.get('q') || undefined
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)

  const list = useFetch(
    () => passwordResetService.list({ status, search, page, per_page: size }),
    [status, search, page, size]
  )
  const counts = useFetch(() => passwordResetService.counts({ search }), [search])

  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  // Halaman terakhir bisa jadi kosong setelah permintaan diproses
  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const reload = () => {
    list.refetch()
    counts.refetch()
    notifyResetChanged()
  }

  const done = () => {
    setTarget(null)
    reload()
  }

  return (
    <Page>
      <PageHeader desc="Permintaan dari form Lupa kata sandi. Set sandi baru, lalu kabari pengguna." />
      <DataSegment
        size="lg"
        value={status}
        items={Object.entries(STATUSES).map(([key, s]) => ({
          key,
          label: `${s.label} ${counts.data?.[key] ?? ''}`,
          to: q.href({ status: key })
        }))}
      />
      <DataToolbar placeholder="Cari nama, username, email, atau no. HP" />
      {list.error && (
        <ErrorNote>
          Gagal memuat permintaan: {errorText(list.error)}{' '}
          <Button variant="outline" size="sm" onClick={reload}>
            Coba lagi
          </Button>
        </ErrorNote>
      )}
      <ResetTable
        rows={rows}
        loading={list.loading}
        onResolve={(request) => setTarget({ request, action: 'resolve' })}
        onReject={(request) => setTarget({ request, action: 'reject' })}
      />
      <DataPager page={page} pages={pages} size={size} total={total} />
      <ProcessDialog target={target} onClose={() => setTarget(null)} onDone={done} />
    </Page>
  )
}
