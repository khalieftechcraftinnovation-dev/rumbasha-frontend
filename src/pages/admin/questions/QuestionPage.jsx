import { useParams, useSearchParams } from 'react-router-dom'

import NotFoundPage from '@/pages/landing/not-found'
import { Page, PageHeader } from '@/shared/admin/common'
import * as db from '@/shared/store'

import Editor from './forms/QuestionEditor'

export default function QuestionPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const questions = db.useDb('questions')
  const record = id ? questions.find((q) => String(q.id) === id) : null
  if (id && !record) return <NotFoundPage overlay />
  return (
    <Page>
      <PageHeader
        title={record ? `Edit soal ${record.code}` : 'Tambah soal'}
        back="/admin/questions"
        desc={
          record
            ? `${record.detail.subject} › ${record.detail.bab} · ${record.detail.level}`
            : 'Satu soal per halaman. Untuk banyak soal, pakai Import Excel.'
        }
      />
      <Editor key={id ?? 'new'} record={record} defaultType={params.get('tipe') ?? 'pg'} />
    </Page>
  )
}
