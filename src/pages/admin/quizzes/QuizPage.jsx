import NotFoundPage from '@/pages/landing/not-found'
import { Page, PageHeader } from '@/shared/admin/common'
import useRecord from '@/shared/admin/useRecord'

import Builder from './forms/QuizBuilder'

export default function QuizPage() {
  const { record, missing } = useRecord('quizzes')
  if (missing) return <NotFoundPage overlay />
  return (
    <Page>
      <PageHeader
        title={record ? 'Edit quiz' : 'Buat quiz'}
        back="/admin/quizzes"
        desc={record ? record.name : 'Tiga langkah: info, pilih soal, lalu jadwal dan kode akses.'}
      />
      <Builder key={record?.id ?? 'new'} record={record} />
    </Page>
  )
}
