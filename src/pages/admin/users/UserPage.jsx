import NotFoundPage from '@/pages/landing/not-found'
import { Page, PageHeader } from '@/shared/admin/common'
import useRecord from '@/shared/admin/useRecord'

import UserEditor from './forms/UserForm'

export default function UserPage() {
  const { record, missing } = useRecord('users')
  if (missing) return <NotFoundPage overlay />
  return (
    <Page>
      <PageHeader
        title={record ? `Edit ${record.name}` : 'Tambah user'}
        back="/admin/users"
        desc="Akun siswa dibuat admin saat siswa daftar paket."
      />
      <UserEditor key={record?.id ?? 'new'} record={record} />
    </Page>
  )
}
