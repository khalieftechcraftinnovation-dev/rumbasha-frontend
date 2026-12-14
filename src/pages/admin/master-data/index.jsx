import { useState } from 'react'
import styled from 'styled-components'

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
import * as db from '@/shared/store'
import { Button, FormDialog, Icon, Segment, useQuery } from '@/shared/ui'

import Hierarchy from './components/Hierarchy'
import { kindKey, KINDS } from './constants'
import MasterDataTable from './tables/MasterDataTable'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    flex-wrap: wrap;
    row-gap: 4px;
  }
`

export default function MasterData() {
  const q = useQuery()
  const all = db.useDb('master')
  const type = q.get('tipe', 'semua')
  const hierarchy = type === 'hirarki'
  const rows = all.filter(
    (m) =>
      (type === 'semua' || kindKey(m.type) === type) &&
      match(m.name, q.get('q')) &&
      (!q.get('status') || m.status.toLowerCase() === q.get('status')) &&
      (!q.get('mapel') || m.parent === q.get('mapel') || m.name === q.get('mapel'))
  )
  const paged = usePaged(rows)
  const [editing, setEditing] = useState(null)
  const create = prop('/admin/master-data', 'CreateButton')
  const toolbar = prop('/admin/master-data', 'Toolbar')
  const questions = db.useDb('questions')
  const tabs = [['hirarki', 'Hirarki mapel'], ['semua', 'Semua'], ...Object.entries(KINDS)]
  const count = (key) =>
    key === 'semua' ? all.length : all.filter((m) => kindKey(m.type) === key).length

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader
          desc={
            hierarchy
              ? 'Hirarki mapel dipakai di Materi, Bank Soal, Image, dan filter siswa.'
              : 'Data acuan untuk filter materi, soal, dan profil siswa.'
          }
        >
          <Button onClick={() => setEditing({})}>
            <Icon name="plus" /> Tambah data
          </Button>
        </PageHeader>
        <Segment
          className="kind-tabs"
          size="lg"
          value={type}
          items={tabs.map(([key, label]) => ({
            key,
            label: key === 'hirarki' ? label : `${label} ${count(key)}`,
            to: key === 'semua' ? '/admin/master-data' : `/admin/master-data?tipe=${key}`
          }))}
        />
        <HierarchyBar rows={questions} depth={3} />
        {hierarchy ? (
          <Hierarchy />
        ) : (
          <>
            <Toolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
            <MasterDataTable rows={paged.rows} setEditing={setEditing} />
            <Pager {...paged} />
          </>
        )}
        <FormDialog
          key={editing?.id ?? 'new'}
          open={Boolean(editing)}
          onClose={() => setEditing(null)}
          title={editing?.id ? 'Edit master data' : 'Tambah master data'}
          fields={create.fields}
          values={
            editing?.id
              ? { ...editing, kind: kindKey(editing.type), active: editing.status === 'Aktif' }
              : { ...create.values, active: true }
          }
          onSubmit={(d) => {
            if (!d.name.trim()) return { error: 'Nama wajib diisi.' }
            const row = {
              name: d.name.trim(),
              type: KINDS[d.kind] ?? d.kind,
              parent: d.parent || d.jenjang || '',
              status: d.active === false ? 'Nonaktif' : 'Aktif'
            }
            if (editing.id) db.update('master', editing.id, row)
            else db.insert('master', { content: '', ...row })
            return null
          }}
        />
      </Wrapper>
    </Page>
  )
}
