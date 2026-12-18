import { useMemo } from 'react'
import styled from 'styled-components'

import { Page, PageHeader } from '@/shared/admin/common'
import DataSegment from '@/shared/admin/components/DataSegment'
import * as db from '@/shared/store'
import { useQuery } from '@/shared/ui'

import TaskTable from './tables/TaskTable'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    max-width: 320px;
  }
  .task-note {
    margin-top: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function Tasks() {
  const q = useQuery()
  const all = db.useDb('tasks')
  const everything = q.get('lihat') === 'semua'
  const rows = all.filter((t) => everything || t.mine)
  const pending = useMemo(() => all.filter((t) => t.mine && !t.done).length, [all])
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc={`Task dari Super Admin · ${pending} belum selesai.`} />
        <DataSegment
          className="kind-tabs"
          size="lg"
          value={everything ? 'semua' : 'saya'}
          items={[
            { key: 'saya', label: 'Task saya', to: q.href({ lihat: '' }) },
            { key: 'semua', label: 'Semua task', to: q.href({ lihat: 'semua' }) }
          ]}
        />
        <TaskTable rows={rows} />
        <p className="task-note">
          Hanya Super Admin yang bisa membuat dan mengubah task. Centang untuk menandai selesai.
        </p>
      </Wrapper>
    </Page>
  )
}
