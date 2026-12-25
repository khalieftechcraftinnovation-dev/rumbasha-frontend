import { App } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import { useAuth } from '@/context/AuthContext'
import useFetch from '@/hooks/useFetch'
import { taskService } from '@/services'
import { errorLines, errorText, PER_PAGE } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { toTask } from '@/shared/admin/tasks'
import { Button, Icon, useQuery } from '@/shared/ui'

import TaskDialog from './components/TaskDialog'
import TaskTable from './tables/TaskTable'

const Wrapper = styled.div`
  .task-note {
    margin-top: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function Tasks() {
  const q = useQuery()
  const { user } = useAuth()
  const { message } = App.useApp()
  const isSuper = user?.role === 'super_admin'
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const [creating, setCreating] = useState(false)
  const [busyId, setBusyId] = useState(null)

  const list = useFetch(() => taskService.list({ page, per_page: size }), [page, size])
  const rows = (list.data?.data ?? []).map(toTask)
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))
  const pending = rows.filter((t) => !t.done).length

  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = async (task, done) => {
    setBusyId(task.id)
    try {
      await taskService.updateStatus(task.id, { status: done ? 'completed' : 'pending' })
      list.refetch()
    } catch (e) {
      message.error(errorLines(e))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader
          desc={`Catatan dari Super Admin untuk semua Admin${rows.length ? ` · ${pending} menunggu di halaman ini` : ''}.`}
        >
          {isSuper && (
            <Button onClick={() => setCreating(true)}>
              <Icon name="plus" /> Tambah task
            </Button>
          )}
        </PageHeader>
        {list.error && (
          <ErrorNote>
            Gagal memuat task: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={list.refetch}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <TaskTable
          rows={rows}
          loading={list.loading}
          canToggle={!isSuper}
          busyId={busyId}
          onToggle={toggle}
        />
        <DataPager page={page} pages={pages} size={size} total={total} />
        <p className="task-note">
          {isSuper
            ? 'Task terlihat oleh semua Admin. Hanya Admin yang bisa menandai selesai.'
            : 'Centang untuk menandai selesai. Status berlaku untuk semua Admin.'}
        </p>
        <TaskDialog open={creating} onClose={() => setCreating(false)} onSaved={list.refetch} />
      </Wrapper>
    </Page>
  )
}
