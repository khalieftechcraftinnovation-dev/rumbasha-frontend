import { App } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { branchService, dropdownService, masterDataService } from '@/services'
import {
  errorLines,
  errorText,
  PER_PAGE,
  STATUS_OPTIONS,
  toOptions
} from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import Hierarchy from './components/Hierarchy'
import MasterDataDialog from './components/MasterDataDialog'
import { BRANCH, branchRow, countKey, KINDS, NO_SUBJECT_FILTER } from './constants'
import MasterDataTable from './tables/MasterDataTable'

const Wrapper = styled.div``

export default function MasterData() {
  const q = useQuery()
  const { message } = App.useApp()
  const [editing, setEditing] = useState(null) // {} = tambah, baris = edit

  const tipe = q.get('tipe', 'semua')
  const hierarchy = tipe === 'hirarki'
  const kind = tipe in KINDS ? tipe : 'semua'
  const branch = kind === BRANCH
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const filters = {
    search: q.get('q') || undefined,
    status: q.get('status') || undefined,
    subject_id: NO_SUBJECT_FILTER.includes(kind) ? undefined : q.get('mapel') || undefined
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(async () => {
    if (hierarchy) return { data: [], meta: { total: 0 } }
    // Cabang tidak berpaginasi dan tidak punya filter mapel
    if (branch) {
      const rows = await branchService.list({ search: filters.search, status: filters.status })
      return { data: rows.map(branchRow), meta: { total: rows.length } }
    }
    return masterDataService.list({
      ...filters,
      type: KINDS[kind]?.type,
      page,
      per_page: size
    })
  }, [filterKey, kind, page, hierarchy, size])
  // Angka tab mengikuti pencarian dan status, tanpa tipe
  const counts = useFetch(
    () => masterDataService.counts({ search: filters.search, status: filters.status }),
    [filters.search, filters.status]
  )
  const subjects = useFetch(() => dropdownService.get('subject'), [])

  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  // Halaman terakhir bisa jadi kosong setelah data dihapus
  useEffect(() => {
    if (!list.loading && list.data && !branch && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, branch, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const reload = () => {
    list.refetch()
    counts.refetch()
  }

  const remove = async (row) => {
    try {
      if (row.isBranch) await branchService.removeMany([row.id])
      else await masterDataService.removeMany([row.id])
      message.success(`“${row.name}” dihapus.`)
      reload()
    } catch (error) {
      // Backend menjelaskan alasan penolakan (masih dipakai, data sistem)
      message.error(errorLines(error))
    }
  }

  const count = (key) => counts.data?.[key] ?? ''
  const tabs = [
    { key: 'hirarki', label: 'Hirarki mapel', to: '/admin/master-data?tipe=hirarki' },
    { key: 'semua', label: `Semua ${count('all')}`, to: '/admin/master-data' },
    ...Object.entries(KINDS).map(([key, k]) => ({
      key,
      label: `${k.label} ${count(countKey(key))}`,
      to: `/admin/master-data?tipe=${key}`
    }))
  ]
  const filterList = [
    ...(NO_SUBJECT_FILTER.includes(kind)
      ? []
      : [{ key: 'mapel', label: 'Mapel', options: toOptions(subjects.data) }]),
    { key: 'status', label: 'Status', options: STATUS_OPTIONS }
  ]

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
        <DataSegment className="kind-tabs" size="lg" value={tipe} items={tabs} />
        {hierarchy ? (
          <Hierarchy />
        ) : (
          <>
            <DataToolbar placeholder="Cari nama atau kode" filters={filterList} />
            {list.error && (
              <ErrorNote>
                Gagal memuat master data: {errorText(list.error)}{' '}
                <Button variant="outline" size="sm" onClick={reload}>
                  Coba lagi
                </Button>
              </ErrorNote>
            )}
            <MasterDataTable
              rows={rows}
              loading={list.loading}
              onEdit={setEditing}
              onDelete={remove}
            />
            {!branch && <DataPager page={page} pages={pages} size={size} total={total} />}
          </>
        )}
        <MasterDataDialog
          open={Boolean(editing)}
          onClose={() => setEditing(null)}
          record={editing?.id ? editing : null}
          defaultKind={kind === 'semua' ? 'mapel' : kind}
          onSaved={reload}
        />
      </Wrapper>
    </Page>
  )
}
