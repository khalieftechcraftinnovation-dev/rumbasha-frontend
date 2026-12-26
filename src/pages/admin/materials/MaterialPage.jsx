import { useParams } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { learningModuleService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import { placementOf } from './constants'
import MaterialEditor from './forms/MaterialForm'

export default function MaterialPage() {
  const { id } = useParams()
  const {
    data: record,
    loading,
    error,
    refetch
  } = useFetch(() => (id ? learningModuleService.get(id) : Promise.resolve(null)), [id])

  if (error?.status === 404) return <NotFoundPage overlay />
  // Data lama dari id sebelumnya tidak boleh mengisi form
  const ready = !id || record?.id === id
  const place = ready && record ? placementOf(record) : {}

  return (
    <Page>
      <PageHeader
        title={id ? 'Edit materi' : 'Tambah materi'}
        back="/admin/materials"
        desc={
          id
            ? [place.subject?.name, place.subject_field?.name, place.chapter?.name]
                .filter(Boolean)
                .join(' › ')
            : 'Upload PDF untuk menu Modul siswa.'
        }
      />
      {error ? (
        <ErrorNote>
          Gagal memuat materi: {errorText(error)}{' '}
          <Button variant="outline" size="sm" onClick={refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      ) : loading || !ready ? (
        <PageLoader label="Memuat data…" />
      ) : (
        <MaterialEditor key={id ?? 'new'} record={record} />
      )}
    </Page>
  )
}
