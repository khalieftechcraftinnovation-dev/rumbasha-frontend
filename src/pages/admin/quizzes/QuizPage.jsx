import { useParams } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { quizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import Builder from './forms/QuizBuilder'

export default function QuizPage() {
  const { id } = useParams()
  const {
    data: record,
    loading,
    error,
    refetch
  } = useFetch(() => (id ? quizService.get(id) : Promise.resolve(null)), [id])

  if (error?.status === 404) return <NotFoundPage overlay />
  // Data lama dari id sebelumnya tidak boleh mengisi form
  const ready = !id || record?.id === id
  // Backend hanya mengizinkan ubah quiz yang belum dimulai
  const started = ready && ['ongoing', 'finished'].includes(record?.schedule_status)

  return (
    <Page>
      <PageHeader
        title={id ? 'Edit quiz' : 'Buat quiz'}
        back="/admin/quizzes"
        desc={
          id
            ? (record?.name ?? '')
            : 'Tiga langkah: info, pilih soal, lalu jadwal dan hadiah. Kode akses dibuat otomatis.'
        }
      />
      {started && (
        <ErrorNote>
          Quiz ini sudah dimulai. Backend hanya mengizinkan ubah quiz yang belum dimulai.
        </ErrorNote>
      )}
      {error ? (
        <ErrorNote>
          Gagal memuat quiz: {errorText(error)}{' '}
          <Button variant="outline" size="sm" onClick={refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      ) : loading || !ready ? (
        <PageLoader label="Memuat data…" />
      ) : (
        <Builder key={id ?? 'new'} record={record} />
      )}
    </Page>
  )
}
