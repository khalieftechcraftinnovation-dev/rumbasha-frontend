import { useState } from 'react'
import styled from 'styled-components'

import {
  downloadCsv,
  match,
  Page,
  PageHeader,
  Pager,
  Toolbar,
  usePaged
} from '@/shared/admin/common'
import { PACKAGES, prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Dialog, Field, Icon, Input, Segment, Select, useQuery } from '@/shared/ui'

import CoinTable from './tables/CoinTable'
import { dateLabel, parseLabel } from './utils'

const Wrapper = styled.div`
  .bulk-bar {
    border-radius: 16px;
    gap: 8px;
    padding-inline: 16px;
    padding-block: 10px;
    margin-bottom: 12px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    flex-wrap: wrap;
    align-items: center;
  }
  .bulk-count {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bulk-actions {
    gap: 4px;
    margin-left: auto;
    display: flex;
  }
  .coins-count {
    margin-top: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .form-stack {
    gap: 16px;
    display: flex;
    flex-direction: column;
  }
  .access-link {
    width: fit-content;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
`

export default function Coins() {
  const q = useQuery()
  const all = db.useDb('coins')
  const [selected, setSelected] = useState(() => new Set())
  const [dialog, setDialog] = useState(null) // { kind: 'coin'|'akses', ids }
  const [mode, setMode] = useState('tambah')
  const [amount, setAmount] = useState(50)
  const [plan, setPlan] = useState('')
  const [until, setUntil] = useState('')
  const toolbar = prop('/admin/coins', 'Toolbar')

  const rows = all.filter((r) => {
    const pkg = PACKAGES.find((p) => String(p.id) === q.get('paket'))?.name
    const ends = parseLabel(r.until)
    const days = ends ? (ends - Date.now()) / 864e5 : null
    const when = q.get('berakhir')
    return (
      match(r.name, q.get('q')) &&
      (!q.get('paket') || r.plan === pkg) &&
      (!q.get('kelas') || r.kelas.replace(/\D/g, '') === q.get('kelas')) &&
      (!when || (days !== null && (when === 'lewat' ? days < 0 : days >= 0 && days <= 30)))
    )
  })
  const paged = usePaged(rows, 12)
  const targets = dialog ? all.filter((r) => dialog.ids.includes(r.id)) : []

  const open = (kind, ids) => {
    if (kind === 'akses') {
      const first = all.find((r) => r.id === ids[0])
      setPlan(first?.plan ?? '')
      const d = parseLabel(first?.until)
      setUntil(
        d
          ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
          : ''
      )
    }
    setDialog({ kind, ids })
  }

  const save = () => {
    db.set('coins', (list) =>
      list.map((r) => {
        if (!dialog.ids.includes(r.id)) return r
        if (dialog.kind === 'coin')
          return {
            ...r,
            coin: Math.max(
              0,
              mode === 'atur' ? amount : r.coin + (mode === 'tambah' ? amount : -amount)
            )
          }
        return {
          ...r,
          plan: plan || '—',
          access: plan ? r.access : '—',
          until: until ? dateLabel(until) : r.until
        }
      })
    )
    setSelected(new Set())
    setDialog(null)
  }

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Ubah coin dan akses siswa, satu per satu atau sekaligus.">
          <Button
            variant="ghost"
            onClick={() =>
              downloadCsv(
                'coin-akses.csv',
                ['Siswa', 'Kelas', 'Paket', 'Akses', 'Coin', 'Berlaku s/d'],
                rows.map((r) => [r.name, r.kelas, r.plan, r.access, r.coin, r.until])
              )
            }
          >
            <Icon name="download" /> Export
          </Button>
        </PageHeader>
        <Toolbar placeholder={toolbar.placeholder} filters={toolbar.filters} />
        {selected.size > 0 && (
          <div className="bulk-bar">
            <span className="bulk-count">{selected.size} dipilih</span>
            <div className="bulk-actions">
              <Button variant="ghost" size="sm" onClick={() => open('coin', [...selected])}>
                <Icon name="coins" /> Ubah coin
              </Button>
              <Button variant="ghost" size="sm" onClick={() => open('akses', [...selected])}>
                <Icon name="key-round" /> Ubah akses
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
                Batal
              </Button>
            </div>
          </div>
        )}
        <CoinTable
          rows={paged.rows}
          select={{ ids: selected, onChange: setSelected }}
          open={open}
        />
        <p className="coins-count">{rows.length} siswa cocok dengan filter.</p>
        <Pager {...paged} selected={selected.size} />

        <Dialog
          open={Boolean(dialog)}
          onClose={() => setDialog(null)}
          size="sm"
          title={dialog?.kind === 'coin' ? 'Ubah coin' : 'Ubah akses'}
          description={targets.length === 1 ? targets[0].name : `${targets.length} siswa dipilih`}
          footer={
            <>
              <Button variant="outline" onClick={() => setDialog(null)}>
                Batal
              </Button>
              <Button onClick={save}>Simpan</Button>
            </>
          }
        >
          {dialog?.kind === 'coin' ? (
            <div className="form-stack">
              {targets.length === 1 && (
                <button
                  type="button"
                  onClick={() => open('akses', dialog.ids)}
                  className="access-link"
                >
                  Ubah akses paket siswa ini →
                </button>
              )}
              <Segment
                value={mode}
                onChange={setMode}
                items={[
                  { key: 'tambah', label: 'Tambah' },
                  { key: 'kurangi', label: 'Kurangi' },
                  { key: 'atur', label: 'Atur jadi' }
                ]}
              />
              <Field label="Jumlah coin" htmlFor="amount">
                <Input
                  id="amount"
                  type="number"
                  min={0}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
              </Field>
              <Field label="Catatan" htmlFor="note" hint="Tampil di riwayat coin siswa.">
                <Input id="note" placeholder="Hadiah juara Daily Quiz minggu ini" />
              </Field>
            </div>
          ) : (
            <div className="form-stack">
              <Field label="Paket" htmlFor="pkg">
                <Select
                  id="pkg"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  placeholder="Tanpa paket (akses dicabut)"
                  options={PACKAGES.map((p) => p.name)}
                />
              </Field>
              <Field label="Berlaku sampai" htmlFor="until">
                <Input
                  id="until"
                  type="date"
                  value={until}
                  onChange={(e) => setUntil(e.target.value)}
                />
              </Field>
            </div>
          )}
        </Dialog>
      </Wrapper>
    </Page>
  )
}
