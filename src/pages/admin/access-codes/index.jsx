import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { quizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, useQuery } from '@/shared/ui'
import { up } from '@/styles/theme'

import CodeCard from './components/CodeCard'

const Wrapper = styled.div`
  .session-tabs {
    margin-bottom: 20px;
    max-width: 360px;
  }
  .session-grid {
    gap: 16px;
    display: grid;
    ${up.sm} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    ${up.xl} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .session-empty {
    padding-block: 40px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

// Sesi yang sedang berjalan atau terjadwal tidak banyak, jadi dimuat sekaligus tanpa paging.
// Sesi selesai bertambah terus, jadi berpaging.
const ACTIVE_LIMIT = 50
const DONE_PER_PAGE = 10

const byStart = (a, b) => String(a.start_at).localeCompare(String(b.start_at))

const loadActive = async () => {
  const get = (schedule_status) =>
    quizService.list({ status: 'published', schedule_status, per_page: ACTIVE_LIMIT })
  const [ongoing, upcoming] = await Promise.all([get('ongoing'), get('upcoming')])
  return {
    rows: [...ongoing.data.sort(byStart), ...upcoming.data.sort(byStart)],
    total: ongoing.data.length + upcoming.data.length
  }
}

const loadDone = async (page, size) => {
  const res = await quizService.list({
    status: 'published',
    schedule_status: 'finished',
    page,
    per_page: size
  })
  return { rows: res.data.sort((a, b) => byStart(b, a)), total: res.meta?.total ?? 0 }
}

export default function AccessCodes() {
  const q = useQuery()
  const done = q.get('waktu') === 'selesai'
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(DONE_PER_PAGE)

  const list = useFetch(() => (done ? loadDone(page, size) : loadActive()), [done, page, size])
  const rows = list.data?.rows ?? []
  const total = list.data?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Kode akses tiap sesi Uji Kom & Tryout. Bacakan atau bagikan ke siswa saat sesi dimulai. Kode dibuat otomatis saat quiz disimpan." />
        <DataSegment
          className="session-tabs"
          size="lg"
          value={done ? 'selesai' : 'aktif'}
          items={[
            { key: 'aktif', label: 'Berjalan & terjadwal', to: '/admin/access-codes' },
            { key: 'selesai', label: 'Selesai', to: '/admin/access-codes?waktu=selesai' }
          ]}
        />
        {list.error && (
          <ErrorNote>
            Gagal memuat sesi: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={list.refetch}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <div className="session-grid">
          {rows.map((z) => (
            <CodeCard key={z.id} quiz={z} live={z.schedule_status === 'ongoing'} />
          ))}
        </div>
        {list.loading && <PageLoader compact label="Memuat sesi…" />}
        {!list.loading && !list.error && rows.length === 0 && (
          <p className="session-empty">Belum ada sesi di tab ini.</p>
        )}
        {done && !list.error && <DataPager page={page} pages={pages} size={size} total={total} />}
      </Wrapper>
    </Page>
  )
}
