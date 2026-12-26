import { useParams, useSearchParams } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { questionService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataSegment from '@/shared/admin/components/DataSegment'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import Editor from './forms/QuestionEditor'
import { TYPE_LABEL } from './importQuestions'

export default function QuestionPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const {
    data: record,
    loading,
    error,
    refetch
  } = useFetch(() => (id ? questionService.get(id) : Promise.resolve(null)), [id])

  if (error?.status === 404) return <NotFoundPage overlay />
  // Data lama dari id sebelumnya tidak boleh mengisi form
  const ready = !id || record?.id === id
  const type = TYPE_LABEL[params.get('tipe')] ? params.get('tipe') : 'single_choice'

  return (
    <Page>
      <PageHeader
        title={id ? `Edit soal ${ready ? record.code : ''}`.trim() : 'Tambah soal'}
        back="/admin/questions"
        desc={
          id
            ? `${TYPE_LABEL[record?.type] ?? ''}`
            : 'Satu soal per halaman. Untuk banyak soal, pakai Import Excel.'
        }
      />
      {!id && (
        <DataSegment
          size="lg"
          value={type}
          items={Object.entries(TYPE_LABEL).map(([key, label]) => ({
            key,
            label,
            to: `/admin/questions/new?tipe=${key}`
          }))}
        />
      )}
      {error ? (
        <ErrorNote>
          Gagal memuat soal: {errorText(error)}{' '}
          <Button variant="outline" size="sm" onClick={refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      ) : loading || !ready ? (
        <PageLoader label="Memuat data…" />
      ) : (
        <Editor key={`${id ?? 'new'}-${type}`} record={record} type={type} />
      )}
    </Page>
  )
}
