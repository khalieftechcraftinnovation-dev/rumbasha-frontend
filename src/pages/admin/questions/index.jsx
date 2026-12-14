import { useState } from 'react'
import styled from 'styled-components'

import {
  HierarchyBar,
  match,
  Page,
  PageHeader,
  Pager,
  Toolbar,
  usePaged
} from '@/shared/admin/common'
import ImportDialog from '@/shared/admin/components/ImportDialog'
import { prop } from '@/shared/admin/data'
import { matchHierarchy } from '@/shared/admin/matchHierarchy'
import * as db from '@/shared/store'
import { Button, Icon, Segment, useQuery } from '@/shared/ui'

import QuestionTable from './tables/QuestionTable'

const Wrapper = styled.div`
  .question-tabs {
    margin-bottom: 16px;
    max-width: 860px;
  }
`

const TYPES = { pg: 'Pilihan ganda', pgk: 'PG kompleks', bs: 'Benar / Salah', isian: 'Isian' }

export default function Questions() {
  const q = useQuery()
  const all = db.useDb('questions')
  const type = q.get('tipe')
  const rows = all.filter(
    (s) =>
      (!type || s.detail?.type === type) &&
      match(s.text, q.get('q')) &&
      matchHierarchy(q, s) &&
      (!q.get('jenjang') || s.detail?.jenjang === q.get('jenjang')) &&
      (!q.get('level') || s.level === q.get('level'))
  )
  const paged = usePaged(rows)
  const toolbar = prop('/admin/questions', 'Toolbar')
  const [importing, setImporting] = useState(false)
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
        <Segment
          className="question-tabs"
          size="lg"
          value={type || 'semua'}
          items={[
            { key: 'semua', label: `Semua ${all.length}`, to: q.href({ tipe: '', hal: '' }) },
            ...Object.entries(TYPES).map(([key, label]) => ({
              key,
              label: `${label} ${all.filter((s) => s.detail?.type === key).length}`,
              to: q.href({ tipe: key, hal: '' })
            }))
          ]}
        />
        <HierarchyBar rows={all} />
        <Toolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
        <QuestionTable rows={paged.rows} />
        <Pager {...paged} />
        <ImportDialog open={importing} onClose={() => setImporting(false)} kind="soal" />
      </Wrapper>
    </Page>
  )
}
