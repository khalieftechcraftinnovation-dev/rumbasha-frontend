import NotFoundPage from '@/pages/landing/not-found'
import { Page, PageHeader } from '@/shared/admin/common'
import useRecord from '@/shared/admin/useRecord'

import MaterialEditor from './forms/MaterialForm'

export default function MaterialPage() {
  const { record, missing } = useRecord('materials')
  if (missing) return <NotFoundPage overlay />
  return (
    <Page>
      <PageHeader
        title={record ? 'Edit materi' : 'Tambah materi'}
        back="/admin/materials"
        desc={
          record
            ? [record.mapel, record.bidang, record.bab].join(' › ')
            : 'Upload PDF untuk menu Modul siswa.'
        }
      />
      <MaterialEditor key={record?.id ?? 'new'} record={record} />
    </Page>
  )
}
