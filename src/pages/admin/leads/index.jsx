import { match, Page, PageHeader, usePaged } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { useQuery } from '@/shared/ui'

import LeadTable from './tables/LeadTable'

export default function Leads() {
  // sementara dicomment karena belum integrasi ke backend; nanti pakai usePaged(rows) untuk paging di frontend
  // const q = useQuery()
  // const all = db.useDb('leads')
  // const rows = all.filter(
  //   (l) =>
  //     match(`${l.name} ${l.school} ${l.phone}`, q.get('q')) &&
  //     (!q.get('sumber') ||
  //       (q.get('sumber') === 'trial' ? l.source === 'Quiz Trial' : l.source !== 'Quiz Trial')) &&
  //     (!q.get('jenjang') || l.jenjang === q.get('jenjang'))
  // )
  // const paged = usePaged(rows)
  const paged = usePaged([])
  const toolbar = prop('/admin/leads', 'Toolbar')
  return (
    <Page>
      <PageHeader desc="Data dari form Quiz Trial dan landing page iklan. Hubungi lewat WhatsApp." />
      <DataToolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
      <LeadTable rows={paged.rows} />
      <DataPager {...paged} />
    </Page>
  )
}
