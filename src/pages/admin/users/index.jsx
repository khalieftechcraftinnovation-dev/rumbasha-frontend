import { useState } from 'react'
import styled from 'styled-components'

import { match, Page, PageHeader, Pager, Toolbar, usePaged } from '@/shared/admin/common'
import ImportDialog from '@/shared/admin/components/ImportDialog'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Icon, Segment, useQuery } from '@/shared/ui'

import UserTable from './tables/UserTable'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    max-width: 640px;
  }
`

const ROLES = { siswa: 'Siswa', tutor: 'Tutor', admin: 'Admin', super: 'Super Admin' }

const roleKey = (u) => Object.keys(ROLES).find((k) => ROLES[k] === u.role) ?? u.detail?.role

export default function Users() {
  const q = useQuery()
  const all = db.useDb('users')
  const role = q.get('role')
  const rows = all.filter(
    (u) =>
      (!role || roleKey(u) === role) &&
      match(`${u.name} ${u.email}`, q.get('q')) &&
      (!q.get('kelas') || String(u.detail?.grade ?? '') === q.get('kelas')) &&
      (!q.get('cabang') || u.detail?.branch === q.get('cabang') || u.note === q.get('cabang')) &&
      (!q.get('status') || u.status.toLowerCase() === q.get('status'))
  )
  const paged = usePaged(rows)
  const toolbar = prop('/admin/users', 'Toolbar')
  const [importing, setImporting] = useState(false)

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Akun siswa, tutor, admin, dan super admin.">
          <Button variant="ghost" onClick={() => setImporting(true)}>
            <Icon name="file-spreadsheet" /> Import Excel
          </Button>
          <Button to="/admin/users/new">
            <Icon name="user-plus" /> Tambah user
          </Button>
        </PageHeader>
        <Segment
          className="kind-tabs"
          size="lg"
          value={role || 'semua'}
          items={[
            { key: 'semua', label: `Semua ${all.length}`, to: q.href({ role: '', hal: '' }) },
            ...Object.entries(ROLES).map(([key, label]) => ({
              key,
              label: `${label} ${all.filter((u) => roleKey(u) === key).length}`,
              to: q.href({ role: key, hal: '' })
            }))
          ]}
        />
        <Toolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
        <UserTable rows={paged.rows} />
        <Pager {...paged} />
        <ImportDialog open={importing} onClose={() => setImporting(false)} kind="user" />
      </Wrapper>
    </Page>
  )
}
