import { App, Button as AntButton, ConfigProvider, Segmented } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { useThemeMode } from '@/context/ThemeModeContext'
import useFetch from '@/hooks/useFetch'
import { imageService } from '@/services'
import { errorLines, errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataActions from '@/shared/admin/components/DataActions'
import DataPager from '@/shared/admin/components/DataPager'
import DataPlacementBar, { placementParams } from '@/shared/admin/components/DataPlacementBar'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { usePageSize } from '@/shared/admin/pageSize'
import { Button, Icon, useQuery } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import UploadDialog from './components/UploadDialog'
import ImageTable from './tables/ImageTable'
import {
  absoluteUrl,
  CATEGORY_LABEL,
  DISABLED_CATEGORIES,
  formatSize,
  hierarchyText,
  SORT_OPTIONS,
  usedText
} from './utils'

const Wrapper = styled.div`
  .gallery {
    gap: 16px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    ${up.sm} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    ${up.xl} {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }
  .shot-frame {
    border-radius: 16px;
    display: grid;
    aspect-ratio: 4/3;
    background-color: ${({ theme }) => theme.colors.surface};
    overflow: hidden;
    place-items: center;
    position: relative;
  }
  .shot-image {
    background-color: #fff;
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }
  .shot-actions {
    gap: 4px;
    right: 8px;
    top: 8px;
    display: flex;
    position: absolute;
    opacity: 0;
    ${transition};
  }
  .shot-button.ant-btn {
    width: 32px;
    min-width: 32px;
    height: 32px;
    border-radius: 9999px;
    padding: 0;
    background-color: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.ink};
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .shot-button.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.ink};
  }
  .shot-icon {
    width: 14px;
    height: 14px;
  }
  .shot-name {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .shot-meta {
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    justify-content: space-between;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .category-tabs {
    max-width: 520px;
  }
  .shot-caption {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Hirarki boleh turun baris (maks 3) supaya tidak terpotong; teks lengkap ada di tooltip */
  .shot-path {
    display: -webkit-box;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }
  .shot-path.is-empty {
    color: ${({ theme }) => theme.colors.faint};
  }

  ${hover} {
    .shot:hover .shot-actions {
      opacity: 1;
    }
  }
`

const Actions = styled.div`
  gap: 6px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .round-button.ant-btn {
    width: 32px;
    min-width: 32px;
    height: 32px;
    border-radius: 9999px;
    padding: 0;
    color: ${({ theme }) => theme.colors.ink};
  }
  .round-button.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
  }
  .round-icon {
    width: 14px;
    height: 14px;
  }
`

const viewTheme = (c) => ({
  components: {
    Segmented: {
      trackBg: c.surface,
      trackPadding: 4,
      itemColor: c.subtle,
      itemHoverColor: c.subtle,
      itemHoverBg: 'transparent',
      itemSelectedBg: c.raised,
      itemSelectedColor: c.ink
    }
  }
})

const ViewSwitch = styled.div`
  .ant-segmented {
    border-radius: 12px;
  }
  .ant-segmented-item {
    border-radius: 8px;
  }
  .ant-segmented-thumb,
  .ant-segmented-item-selected {
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .ant-segmented-item-label {
    width: 32px;
    min-height: 0;
    height: 32px;
    padding: 0;
    display: grid;
    place-items: center;
    line-height: 1;
  }
  .view-icon {
    width: 16px;
    height: 16px;
  }
`

const PER_PAGE = 10

export default function Images() {
  const q = useQuery()
  const { message } = App.useApp()
  const { palette } = useThemeMode()
  const view = q.get('view', 'grid')
  // Link lama ke kategori yang dinonaktifkan jatuh ke "Semua"
  const rawCategory = q.get('kategori')
  const category = DISABLED_CATEGORIES.includes(rawCategory) ? null : rawCategory
  const page = Math.max(1, Number(q.get('hal')) || 1)
  const size = usePageSize(PER_PAGE)
  const [uploading, setUploading] = useState(false)
  const [copied, setCopied] = useState(null)

  const { subject_id, subject_field_id, chapter_id, subchapter_id, topic_id } = placementParams(q)
  // Angka tab mengikuti semua filter kecuali kategori
  const filters = {
    search: q.get('q') || undefined,
    sort: q.get('urut') || undefined,
    subject_id,
    subject_field_id,
    chapter_id,
    subchapter_id,
    topic_id
  }
  const filterKey = JSON.stringify(filters)

  const list = useFetch(
    () => imageService.list({ ...filters, category: category || undefined, page, per_page: size }),
    [filterKey, category, page, size]
  )
  const counts = useFetch(() => imageService.categoryCounts(filters), [filterKey])

  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / size))

  // Halaman terakhir bisa jadi kosong setelah data dihapus
  useEffect(() => {
    if (!list.loading && list.data && page > pages)
      q.set({ hal: String(pages) }, { keepPage: true })
  }, [list.loading, list.data, page, pages]) // eslint-disable-line react-hooks/exhaustive-deps

  const reload = () => {
    list.refetch()
    counts.refetch()
  }

  const remove = async (image) => {
    try {
      await imageService.removeMany([image.id])
      message.success(`Gambar “${image.name}” dihapus.`)
      reload()
    } catch (error) {
      // Gambar yang masih dipakai soal aktif ditolak backend
      message.error(errorLines(error))
    }
  }

  const copy = async (image) => {
    try {
      await navigator.clipboard.writeText(absoluteUrl(image.url))
      setCopied(image.id)
      setTimeout(() => setCopied(null), 1200)
    } catch {
      message.error('Link tidak bisa disalin. Izinkan akses clipboard di browser.')
    }
  }

  const copyButton = (image, className, iconClass) => (
    <AntButton
      type="text"
      shape="circle"
      onClick={() => copy(image)}
      title="Salin link gambar"
      aria-label="Salin link gambar"
      className={className}
      icon={<Icon name={copied === image.id ? 'check' : 'link-2'} className={iconClass} />}
    />
  )
  const deleteButton = (image) => (
    <DataActions what={image.name} onDelete={image.can_delete ? () => remove(image) : undefined} />
  )
  const actions = (image) => (
    <Actions>
      {copyButton(image, 'round-button', 'round-icon')}
      {deleteButton(image)}
    </Actions>
  )

  const count = (key) => counts.data?.[key] ?? ''
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Gambar untuk soal, banner, dan landing page.">
          <Button onClick={() => setUploading(true)}>
            <Icon name="upload" /> Upload gambar
          </Button>
        </PageHeader>
        <DataSegment
          className="category-tabs"
          size="lg"
          value={category || 'semua'}
          items={[
            { key: 'semua', label: `Semua ${count('all')}`, to: q.href({ kategori: '', hal: '' }) },
            ...Object.entries(CATEGORY_LABEL).map(([key, label]) => ({
              key,
              label: `${label} ${count(key)}`,
              to: q.href({ kategori: key, hal: '' }),
              disabled: DISABLED_CATEGORIES.includes(key)
            }))
          ]}
        />
        <DataPlacementBar imageLevels />
        <DataToolbar
          placeholder="Cari nama gambar atau file"
          filters={[{ key: 'urut', label: 'Urutan', all: 'Terbaru', options: SORT_OPTIONS }]}
          right={
            <ConfigProvider theme={viewTheme(palette)}>
              <ViewSwitch>
                <Segmented
                  value={view}
                  options={[
                    {
                      value: 'grid',
                      title: 'Tampilan grid',
                      label: <Icon name="layout-grid" className="view-icon" />
                    },
                    {
                      value: 'list',
                      title: 'Tampilan daftar',
                      label: <Icon name="list" className="view-icon" />
                    }
                  ]}
                  onChange={(v) => q.set({ view: v === 'grid' ? '' : v }, { keepPage: true })}
                />
              </ViewSwitch>
            </ConfigProvider>
          }
        />
        {list.error && (
          <ErrorNote>
            Gagal memuat gambar: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={reload}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        {view === 'list' ? (
          <ImageTable rows={rows} loading={list.loading} actions={actions} />
        ) : (
          <div className="gallery">
            {rows.map((i) => (
              <div key={i.id} className="shot">
                <div className="shot-frame">
                  <img src={i.url} alt={i.name} loading="lazy" className="shot-image" />
                  <div className="shot-actions">
                    {copyButton(i, 'shot-button', 'shot-icon')}
                    {deleteButton(i)}
                  </div>
                </div>
                <p className="shot-name">{i.name}</p>
                <p className="shot-meta">
                  <span>{CATEGORY_LABEL[i.category] ?? i.category}</span>
                  <span>{formatSize(i.size_bytes)}</span>
                </p>
                {i.category === 'question' && (
                  <p
                    className={`shot-path${hierarchyText(i) ? '' : ' is-empty'}`}
                    title={hierarchyText(i) || undefined}
                  >
                    {hierarchyText(i) || 'Tanpa hirarki'}
                  </p>
                )}
                {usedText(i) && (
                  <p className="shot-caption" title={usedText(i)}>
                    {usedText(i)}
                  </p>
                )}
              </div>
            ))}
            {list.loading && !rows.length && <PageLoader compact label="Memuat gambar…" />}
            {!list.loading && !rows.length && <p>Belum ada gambar yang cocok.</p>}
          </div>
        )}
        <DataPager page={page} pages={pages} size={size} total={total} />
        <UploadDialog open={uploading} onClose={() => setUploading(false)} onUploaded={reload} />
      </Wrapper>
    </Page>
  )
}
