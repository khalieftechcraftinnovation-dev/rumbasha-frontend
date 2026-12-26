import { useParams } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { userService } from '@/services'
import { Page, PageHeader } from '@/shared/admin/common'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import { errorText } from './constants'
import UserEditor from './forms/UserForm'

export default function UserPage() {
  const { id } = useParams()
  const {
    data: record,
    loading,
    error,
    refetch
  } = useFetch(() => (id ? userService.get(id) : Promise.resolve(null)), [id])

  if (error?.status === 404) return <NotFoundPage overlay />
  // Data lama dari id sebelumnya tidak boleh mengisi form
  const ready = !id || record?.id === id

  return (
    <Page>
      <PageHeader
        title={id ? `Edit ${ready ? record.name : 'user'}` : 'Tambah user'}
        back="/admin/users"
        desc="Akun siswa dibuat admin saat siswa daftar paket."
      />
      {error ? (
        <ErrorNote>
          Gagal memuat data user: {errorText(error)}{' '}
          <Button variant="outline" size="sm" onClick={refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      ) : loading || !ready ? (
        <PageLoader label="Memuat data…" />
      ) : (
        <UserEditor key={id ?? 'new'} record={record} />
      )}
    </Page>
  )
}
