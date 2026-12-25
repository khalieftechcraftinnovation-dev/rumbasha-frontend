import { App, DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { dailyQuizReportService, quizReportService } from '@/services'
import { errorLines, errorText } from '@/shared/admin/apiHelpers'
import { downloadCsv, Page, PageHeader } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataPlacementBar, { placementParams } from '@/shared/admin/components/DataPlacementBar'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'

import ReportOverview from './components/ReportOverview'
import SettingsDialog from './components/SettingsDialog'
import { fetchAllRows, rangeParams, REPORT_PER_PAGE, tabOf, TABS } from './constants'
import { periodText } from './overview'
import { DAILY_EXPORT_HEAD, dailyExportRow } from './tables/DailyStudentColumns'
import DailyStudentTable from './tables/DailyStudentTable'
import { EVENT_HEAD, eventCells } from './tables/ReportQuizColumns'
import ReportQuizTable from './tables/ReportQuizTable'

const Wrapper = styled.div`
  .report-bar {
    gap: 12px;
    margin-bottom: 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
  .report-tabs {
    width: 320px;
  }
  .report-range {
    width: 280px;
  }
  .report-body {
    margin-top: 20px;
  }
  .report-note {
    margin-bottom: 8px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .report-loading {
    padding-block: 24px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const asDay = (iso) => dayjs(String(iso).slice(0, 10))

export default function ReportQuiz() {
  const q = useQuery()
  const { message } = App.useApp()
  const [settings, setSettings] = useState(false)
  const [exporting, setExporting] = useState(false)

  const tab = tabOf(q.get('tipe'))
  const daily = tab.key === 'daily'
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(REPORT_PER_PAGE)
  const range = rangeParams(q)
  const filters = {
    search: q.get('q') || undefined,
    ...range,
    ...placementParams(q)
  }
  const filterKey = JSON.stringify(filters)

  // Kartu & grafik tidak ikut pencarian dan halaman
  const { search: _search, ...scope } = filters
  const overview = useFetch(
    () => quizReportService.overview({ type: tab.api, ...scope }),
    [tab.api, JSON.stringify(scope)]
  )

  // Hasil ditandai dengan tab asalnya: useFetch menyimpan data lama selama memuat ulang,
  // jadi pindah tab tidak boleh memakai payload tab sebelumnya (bentuknya beda).
  const list = useFetch(async () => {
    const res = daily
      ? await dailyQuizReportService.list({ ...filters, page, per_page: size })
      : await quizReportService.list({
          ...filters,
          type: tab.api,
          page,
          per_page: size
        })
    return { tab: tab.key, res }
  }, [tab.key, tab.api, filterKey, page, size])
  const listRes = list.data?.tab === tab.key ? list.data.res : null
  // Daily Quiz: { period, students }; Uji Kom/Tryout: daftar event
  const rawRows = daily ? listRes?.data?.students : listRes?.data
  const rows = Array.isArray(rawRows) ? rawRows : []
  const period = daily ? listRes?.data?.period : null
  const total = listRes?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  const detailSearch = new URLSearchParams(Object.entries(range).filter(([, v]) => v)).toString()

  const exportCsv = async () => {
    setExporting(true)
    try {
      if (daily) {
        const all = await fetchAllRows(async (p, per) => {
          const r = await dailyQuizReportService.list({ ...filters, page: p, per_page: per })
          return { rows: r.data?.students ?? [], total: r.meta?.total }
        })
        downloadCsv('report-quiz-daily.csv', DAILY_EXPORT_HEAD, all.map(dailyExportRow))
      } else {
        const all = await fetchAllRows(async (p, per) => {
          const r = await quizReportService.list({
            ...filters,
            type: tab.api,
            page: p,
            per_page: per
          })
          return { rows: r.data ?? [], total: r.meta?.total }
        })
        downloadCsv(`report-quiz-${tab.key}.csv`, EVENT_HEAD, all.map(eventCells))
      }
    } catch (error) {
      message.error(errorLines(error))
    } finally {
      setExporting(false)
    }
  }

  const shown = range.date_from
    ? [asDay(range.date_from), range.date_to ? asDay(range.date_to) : null]
    : overview.data?.period
      ? [asDay(overview.data.period.date_from), asDay(overview.data.period.date_to)]
      : null

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Nilai Daily Quiz, Uji Kom, dan Tryout.">
          <Button variant="ghost" onClick={() => setSettings(true)}>
            <Icon name="settings" /> Pengaturan
          </Button>
          <Button variant="ghost" disabled={exporting} onClick={exportCsv}>
            <Icon name="download" /> {exporting ? 'Menyiapkan…' : 'Export Excel'}
          </Button>
        </PageHeader>
        <div className="report-bar">
          <DataSegment
            className="report-tabs"
            flush
            value={tab.key}
            items={TABS.map(({ key, label, to }) => ({ key, label, to }))}
          />
          <DatePicker.RangePicker
            className="report-range"
            allowClear
            format="DD MMM YYYY"
            value={shown}
            onChange={(d) =>
              q.set({
                dari: d?.[0]?.format('YYYY-MM-DD') ?? '',
                sampai: d?.[1]?.format('YYYY-MM-DD') ?? ''
              })
            }
          />
        </div>
        <DataPlacementBar depth={3} />
        <DataToolbar placeholder={daily ? 'Cari nama atau kode siswa' : 'Cari nama quiz'} />

        {overview.error && (
          <ErrorNote>
            Gagal memuat ringkasan: {errorText(overview.error)}{' '}
            <Button variant="outline" size="sm" onClick={overview.refetch}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        {overview.loading && <p className="report-loading">Memuat ringkasan…</p>}
        {overview.data && <ReportOverview data={overview.data} />}

        <div className="report-body">
          {list.error && (
            <ErrorNote>
              Gagal memuat laporan: {errorText(list.error)}{' '}
              <Button variant="outline" size="sm" onClick={list.refetch}>
                Coba lagi
              </Button>
            </ErrorNote>
          )}
          {daily && period && (
            <p className="report-note">
              Rekap per siswa · periode {periodText(period)} · peringkat dari total poin
            </p>
          )}
          {daily ? (
            <DailyStudentTable
              rows={rows}
              loading={list.loading}
              search={detailSearch ? `?${detailSearch}` : ''}
            />
          ) : (
            <ReportQuizTable rows={rows} loading={list.loading} />
          )}
          <DataPager page={page} pages={pages} size={size} total={total} />
        </div>
        <SettingsDialog
          open={settings}
          onClose={() => setSettings(false)}
          onSaved={() => {
            overview.refetch()
            list.refetch()
          }}
        />
      </Wrapper>
    </Page>
  )
}
