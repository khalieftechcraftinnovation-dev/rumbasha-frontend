import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { coinPackageService, planService } from '@/services'
import { errorLines, errorText, STATUS_OPTIONS } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button, Icon, useQuery } from '@/shared/ui'

import PlanDialog from './components/PlanDialog'
import { KINDS } from './constants'
import PlanTable from './tables/PlanTable'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    max-width: 420px;
  }
`

export default function Plans() {
  const q = useQuery()
  const { message } = App.useApp()
  const [editing, setEditing] = useState(null) // {} = baru, baris = edit

  const kind = q.get('jenis') in KINDS ? q.get('jenis') : ''
  const filters = { search: q.get('q') || undefined, status: q.get('status') || undefined }
  const filterKey = JSON.stringify(filters)

  // Dua daftar tanpa pagination; tab hanya menyaring hasilnya
  const plans = useFetch(() => planService.list(filters), [filterKey])
  const coins = useFetch(() => coinPackageService.list(filters), [filterKey])

  const all = [
    ...(plans.data ?? []).map((p) => ({ ...p, kind: 'langganan' })),
    ...(coins.data ?? []).map((p) => ({ ...p, kind: 'coin' }))
  ]
  const rows = kind ? all.filter((p) => p.kind === kind) : all
  const loading = plans.loading || coins.loading
  const error = plans.error ?? coins.error
  const count = (key) => (plans.data && coins.data ? all.filter((p) => p.kind === key).length : '')

  const reload = () => {
    plans.refetch()
    coins.refetch()
  }

  const remove = async (row) => {
    try {
      const service = row.kind === 'coin' ? coinPackageService : planService
      await service.removeMany([row.id])
      message.success(`Paket ${row.name} dihapus.`)
      reload()
    } catch (e) {
      message.error(errorLines(e))
    }
  }

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Paket langganan dan paket coin di halaman Paket & Coin siswa.">
          <Button onClick={() => setEditing({})}>
            <Icon name="plus" /> Tambah paket
          </Button>
        </PageHeader>
        <DataSegment
          className="kind-tabs"
          size="lg"
          value={kind || 'semua'}
          items={[
            {
              key: 'semua',
              label: `Semua ${plans.data && coins.data ? all.length : ''}`,
              to: q.href({ jenis: '' })
            },
            ...Object.entries(KINDS).map(([key, k]) => ({
              key,
              label: `${k.label} ${count(key)}`,
              to: q.href({ jenis: key })
            }))
          ]}
        />
        <DataToolbar
          placeholder="Cari nama paket"
          filters={[{ key: 'status', label: 'Status', options: STATUS_OPTIONS }]}
        />
        {error && (
          <ErrorNote>
            Gagal memuat paket: {errorText(error)}{' '}
            <Button variant="outline" size="sm" onClick={reload}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <PlanTable rows={rows} loading={loading} onEdit={setEditing} onDelete={remove} />
        <PlanDialog
          open={Boolean(editing)}
          onClose={() => setEditing(null)}
          record={editing?.id ? editing : null}
          defaultKind={kind || 'langganan'}
          onSaved={reload}
        />
      </Wrapper>
    </Page>
  )
}
