import { useState } from 'react'
import styled from 'styled-components'

import { Page, PageHeader } from '@/shared/admin/common'
import DataSegment from '@/shared/admin/components/DataSegment'
import { hasCode } from '@/shared/admin/quizCode'
import * as db from '@/shared/store'
import { useQuery } from '@/shared/ui'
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

export default function AccessCodes() {
  const q = useQuery()
  const quizzes = db.useDb('quizzes')
  const done = q.get('waktu') === 'selesai'
  const [now] = useState(Date.now)
  const ended = (d) => d.status === 'selesai' || (d.endsAt && Date.parse(d.endsAt) < now)
  const live = (d) => !done && Date.parse(d.startsAt) <= now
  const rows = quizzes
    .filter((z) => hasCode(z) && z.detail.status !== 'draft' && Boolean(ended(z.detail)) === done)
    .sort((a, b) => String(a.detail.startsAt).localeCompare(String(b.detail.startsAt)))
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Kode akses tiap sesi Uji Kom & Tryout. Bacakan atau bagikan ke siswa saat sesi dimulai." />
        <DataSegment
          className="session-tabs"
          size="lg"
          value={done ? 'selesai' : 'aktif'}
          items={[
            { key: 'aktif', label: 'Berjalan & terjadwal', to: '/admin/access-codes' },
            { key: 'selesai', label: 'Selesai', to: '/admin/access-codes?waktu=selesai' }
          ]}
        />
        <div className="session-grid">
          {rows.map((z) => (
            <CodeCard key={z.id} quiz={z} live={live(z.detail)} ended={done} />
          ))}
        </div>
        {rows.length === 0 && <p className="session-empty">Belum ada sesi di tab ini.</p>}
      </Wrapper>
    </Page>
  )
}
