import {
  HierarchyBar,
  match,
  Page,
  PageHeader,
  Pager,
  Toolbar,
  usePaged
} from '@/shared/admin/common'
import { prop } from '@/shared/admin/data'
import { matchHierarchy } from '@/shared/admin/matchHierarchy'
import * as db from '@/shared/store'
import { Button, Icon, useQuery } from '@/shared/ui'

import MaterialTable from './tables/MaterialTable'

export default function Materials() {
  const q = useQuery()
  const all = db.useDb('materials')
  const rows = all.filter(
    (m) =>
      match(m.title, q.get('q')) &&
      matchHierarchy(q, m) &&
      (!q.get('jenjang') || m.jenjang === q.get('jenjang')) &&
      (!q.get('status') || m.status.toLowerCase() === q.get('status'))
  )
  const paged = usePaged(rows)
  const toolbar = prop('/admin/materials', 'Toolbar')
  return (
    <Page>
      <PageHeader desc="PDF yang tampil di menu Modul siswa.">
        <Button to="/admin/materials/new">
          <Icon name="plus" /> Tambah materi
        </Button>
      </PageHeader>
      <HierarchyBar rows={all} />
      <Toolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
      <MaterialTable rows={paged.rows} />
      <Pager {...paged} />
    </Page>
  )
}
