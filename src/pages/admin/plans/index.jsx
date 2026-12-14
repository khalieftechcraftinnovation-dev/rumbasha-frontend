import { useState } from 'react'
import styled from 'styled-components'

import { Page, PageHeader } from '@/shared/admin/common'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, ConfirmDelete, FormDialog, Icon, Segment, useQuery } from '@/shared/ui'

import PlanTable from './tables/PlanTable'
import { toPlan } from './utils'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    max-width: 420px;
  }
`

export default function Plans() {
  const q = useQuery()
  const all = db.useDb('planList')
  const kind = q.get('jenis')
  const rows = all.filter((p) => !kind || p.kind === kind)
  const fields = prop('/admin/plans', 'CreateButton').fields
  const [editing, setEditing] = useState(null)
  const [removing, setRemoving] = useState(null)

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Paket langganan dan paket coin di halaman Paket & Coin siswa.">
          <Button onClick={() => setEditing({})}>
            <Icon name="plus" /> Tambah paket
          </Button>
        </PageHeader>
        <Segment
          className="kind-tabs"
          size="lg"
          value={kind || 'semua'}
          items={[
            { key: 'semua', label: 'Semua', to: q.href({ jenis: '' }) },
            { key: 'langganan', label: 'Langganan', to: q.href({ jenis: 'langganan' }) },
            { key: 'coin', label: 'Coin', to: q.href({ jenis: 'coin' }) }
          ]}
        />
        <PlanTable rows={rows} setEditing={setEditing} />
        <FormDialog
          key={editing?.id ?? 'new'}
          open={Boolean(editing)}
          onClose={() => setEditing(null)}
          title={editing?.id ? `Edit ${editing.name}` : 'Tambah paket'}
          fields={fields}
          values={
            editing?.id
              ? { ...editing, features: editing.features.join('\n') }
              : prop('/admin/plans', 'CreateButton').values
          }
          onSubmit={(data) => {
            if (!data.name.trim()) return { error: 'Nama paket wajib diisi.' }
            if (editing.id) db.update('planList', editing.id, toPlan(data))
            else db.insert('planList', toPlan(data))
            return null
          }}
        />
        <ConfirmDelete
          open={Boolean(removing)}
          onClose={() => setRemoving(null)}
          what={removing?.name}
          onConfirm={() => db.remove('planList', removing.id)}
        />
      </Wrapper>
    </Page>
  )
}
