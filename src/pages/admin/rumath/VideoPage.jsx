import NotFoundPage from '@/pages/landing/not-found'
import { Page, PageHeader } from '@/shared/admin/common'
import useRecord from '@/shared/admin/useRecord'

import VideoEditor from './forms/VideoForm'

export default function VideoPage() {
  const { record, missing } = useRecord('videos')
  if (missing) return <NotFoundPage overlay />
  return (
    <Page>
      <PageHeader
        title={record ? 'Edit video' : 'Tambah video'}
        back="/admin/rumath"
        desc={
          record ? `${record.kind} · video ${record.order}` : 'Video materi RUMATH per jenis soal.'
        }
      />
      <VideoEditor key={record?.id ?? 'new'} record={record} />
    </Page>
  )
}
