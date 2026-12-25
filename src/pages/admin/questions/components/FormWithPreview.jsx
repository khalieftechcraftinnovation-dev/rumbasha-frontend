// Form soal di kiri, pratinjau tampilan siswa di kanan (layar lebar) atau di bawahnya.
// Dipakai form tambah/edit manual dan halaman preview import.
import styled from 'styled-components'

import DataCard from '@/shared/admin/components/DataCard'
import { up } from '@/styles/theme'

import AnswerPreview from './AnswerPreview'

const Layout = styled.div`
  gap: 24px;
  display: grid;
  align-items: start;
  ${up.xl} {
    grid-template-columns: minmax(0, 1fr) 400px;
  }
  .form-card {
    padding: 24px;
    min-width: 0;
  }
`

export default function FormWithPreview({ seed, form, onReorder, children }) {
  return (
    <Layout>
      <DataCard className="form-card">{children}</DataCard>
      <AnswerPreview seed={seed} form={form} onReorder={onReorder} />
    </Layout>
  )
}
