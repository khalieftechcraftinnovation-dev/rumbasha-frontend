import styled from 'styled-components'

import { match, Page, PageHeader, usePaged } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import { KIND } from '@/shared/admin/constants'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Icon, useQuery } from '@/shared/ui'

import QuizTable from './tables/QuizTable'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    max-width: 600px;
  }
`

export default function Quizzes() {
  const q = useQuery()
  const all = db.useDb('quizzes')
  const type = q.get('tipe')
  const rows = all.filter(
    (z) =>
      (!type || z.detail.kind === type) &&
      match(z.name, q.get('q')) &&
      (!q.get('jenjang') || z.jenjang === q.get('jenjang')) &&
      (!q.get('mapel') || z.detail.subject === q.get('mapel')) &&
      (!q.get('status') || z.detail.status === q.get('status'))
  )
  const paged = usePaged(rows)
  const toolbar = prop('/admin/quizzes', 'Toolbar')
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
            ...Object.entries(KIND).map(([key, label]) => ({
              key,
              label,
              to: q.href({ tipe: key, hal: '' })
            }))
          ]}
        />
        <DataToolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
        <QuizTable rows={paged.rows} />
        <DataPager {...paged} />
      </Wrapper>
    </Page>
  )
}
