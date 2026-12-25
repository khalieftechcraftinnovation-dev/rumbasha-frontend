import { App } from 'antd'
import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { dropdownService, userService } from '@/services'
import { errorText, toOptions } from '@/shared/admin/apiHelpers'
import { downloadCsv, Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import { useAllGradeOptions } from '../users/useMasterOptions'
import ManageDialog from './components/ManageDialog'
import { PER_PAGE, SUBSCRIPTION_FILTER } from './constants'
import { accessText, classText, untilText } from './tables/CoinColumns'
import CoinTable from './tables/CoinTable'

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
`

export default function Coins() {
  const q = useQuery()
  const { message } = App.useApp()
  const [selected, setSelected] = useState(() => new Set())
  const [dialog, setDialog] = useState(null) // { ids, tab }
  const [exporting, setExporting] = useState(false)
  // Baris yang pernah tampil, supaya siswa terpilih dari halaman lain tetap punya nama dan akses
  const seen = useRef(new Map())

  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const filters = {
    role: 'student',
    search: q.get('q') || undefined,
    grade_id: q.get('kelas') || undefined,
    plan_id: q.get('paket') || undefined,
    subscription: q.get('langganan') || undefined
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(
    () => userService.list({ ...filters, page, per_page: size }),
    [filterKey, page, size]
  )
  const plans = useFetch(() => dropdownService.get('subscription_plan'), [])
  const grades = useAllGradeOptions()

  const rows = list.data?.data ?? []
  rows.forEach((r) => seen.current.set(r.id, r))
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))
  const targets = dialog ? dialog.ids.map((id) => seen.current.get(id)).filter(Boolean) : []

  // Halaman terakhir bisa jadi kosong setelah data berubah
  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const done = () => {
    setSelected(new Set())
    setDialog(null)
    list.refetch()
  }

  // Export membawa semua siswa yang cocok dengan filter, bukan hanya halaman yang tampil
  const exportAll = async () => {
    setExporting(true)
    try {
      const all = []
      for (let p = 1; p <= 100; p += 1) {
        const res = await userService.list({ ...filters, page: p, per_page: 100 })
        all.push(...res.data)
        if (all.length >= res.meta.total || !res.data.length) break
      }
      downloadCsv(
        'coin-akses.csv',
        ['Siswa', 'Kode', 'Kelas', 'Paket', 'Akses', 'Coin', 'Berlaku s/d'],
        all.map((u) => [
          u.name,
          u.student_code,
          classText(u),
          u.access?.plan?.name ?? 'Tanpa paket',
          accessText(u),
          u.coin_balance,
          untilText(u)
        ])
      )
    } catch (error) {
      message.error(`Export gagal: ${errorText(error)}`)
    } finally {
      setExporting(false)
    }
  }

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Top up coin, beri paket, dan atur akses siswa, satu per satu atau sekaligus.">
          <Button variant="ghost" onClick={exportAll} disabled={exporting}>
            <Icon name="download" /> {exporting ? 'Menyiapkan…' : 'Export'}
          </Button>
        </PageHeader>
        <DataToolbar
          placeholder="Cari nama, username, atau email siswa"
          filters={[
            { key: 'paket', label: 'Paket', options: toOptions(plans.data) },
            { key: 'kelas', label: 'Kelas', options: grades },
            { key: 'langganan', label: 'Langganan', options: SUBSCRIPTION_FILTER }
          ]}
        />
        {selected.size > 0 && (
          <div className="bulk-bar">
            <span className="bulk-count">{selected.size} dipilih</span>
            <div className="bulk-actions">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDialog({ ids: [...selected], tab: 'coin' })}
              >
                <Icon name="coins" /> Top up coin
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDialog({ ids: [...selected], tab: 'paket' })}
              >
                <Icon name="key-round" /> Beri paket
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
                Batal
              </Button>
            </div>
          </div>
        )}
        {list.error && (
          <ErrorNote>
            Gagal memuat siswa: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={list.refetch}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <CoinTable
          rows={rows}
          loading={list.loading}
          select={{ ids: selected, onChange: setSelected }}
          onManage={(ids) => setDialog({ ids, tab: 'coin' })}
        />
        <p className="coins-count">{total} siswa cocok dengan filter.</p>
        <DataPager page={page} pages={pages} size={size} total={total} selected={selected.size} />
        <ManageDialog
          key={dialog ? dialog.ids.join(',') + dialog.tab : 'closed'}
          open={Boolean(dialog)}
          targets={targets}
          tab={dialog?.tab}
          onClose={() => setDialog(null)}
          onDone={done}
        />
      </Wrapper>
    </Page>
  )
}
