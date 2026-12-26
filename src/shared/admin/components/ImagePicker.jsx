// Pilih gambar dari Image Library (backend). onPick menerima objek gambar ({ id, name, url, … }).
import { Button as AntButton, Select } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { imageService } from '@/services'
import { Button, Input } from '@/shared/ui'
import { up } from '@/styles/theme'

import { errorText } from '../apiHelpers'
import { hierarchyText } from '../imageHierarchy'
import usePlacementOptions, { IMAGE_PLACEMENT } from '../usePlacementOptions'
import DataModal from './DataModal'
import DataPager from './DataPager'
import ErrorNote from './ErrorNote'

const PER_PAGE = 12

const LABELS = ['Mapel', 'Bidang studi', 'Bab', 'Subbab', 'Topik']

const Wrapper = styled.div`
  .picker-search {
    margin-bottom: 12px;
  }
  .picker-filter {
    gap: 8px;
    margin-bottom: 12px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    ${up.sm} {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  .picker-filter-reset {
    margin-bottom: 12px;
    display: flex;
    font-size: 12px;
    align-items: center;
    justify-content: space-between;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .picker-grid {
    gap: 12px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    ${up.sm} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .pick.ant-btn {
    padding: 8px;
    height: auto;
    display: block;
    border-radius: 16px;
    border: 1px solid ${({ theme }) => theme.colors.border2};
    background-color: transparent;
    text-align: left;
    white-space: normal;
    font-weight: 400;
    box-shadow: none;
  }
  .pick.ant-btn:not(:disabled):hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: transparent;
  }
  .pick-frame {
    border-radius: 12px;
    display: grid;
    aspect-ratio: 4/3;
    background-color: ${({ theme }) => theme.colors.surface};
    overflow: hidden;
    place-items: center;
  }
  .pick-image {
    background-color: #fff;
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }
  .pick-name {
    margin-top: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .pick-path {
    display: -webkit-box;
    font-size: 11px;
    line-height: ${1.25 / 0.6875};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }
  .picker-empty {
    padding-block: 24px;
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

/** Isi awal filter dari placement form pemanggil ({ education_level_id, grade_id, … }). */
const initialFilter = (placement = {}) =>
  Object.fromEntries(IMAGE_PLACEMENT.map((key) => [key, placement[key] || undefined]))

function Gallery({ category, placement: initial, onPick, onClose }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState(() => initialFilter(initial))
  const { levels } = usePlacementOptions(filter, { withGrade: false })
  const filtered = IMAGE_PLACEMENT.some((key) => filter[key])
  const params = Object.fromEntries(IMAGE_PLACEMENT.map((key) => [key, filter[key]]))

  const list = useFetch(
    () =>
      imageService.list({
        category,
        search: search || undefined,
        ...params,
        page,
        per_page: PER_PAGE
      }),
    [category, search, JSON.stringify(params), page]
  )
  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / PER_PAGE))

  // Mengubah satu level mengosongkan level di bawahnya
  const change = (key, value) => {
    const at = IMAGE_PLACEMENT.indexOf(key)
    setFilter((f) =>
      Object.fromEntries(
        IMAGE_PLACEMENT.map((k, i) => [
          k,
          i < at ? f[k] : i === at ? value || undefined : undefined
        ])
      )
    )
    setPage(1)
  }

  return (
    <Wrapper>
      <Input
        className="picker-search"
        allowClear
        placeholder="Cari nama gambar"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setPage(1)
        }}
      />
      {category === 'question' && (
        <>
          <div className="picker-filter">
            {IMAGE_PLACEMENT.map((key, i) => (
              <Select
                key={key}
                allowClear
                showSearch
                optionFilterProp="label"
                placeholder={LABELS[i]}
                aria-label={LABELS[i]}
                options={levels[key].options}
                loading={levels[key].loading}
                disabled={i > 0 && !filter[IMAGE_PLACEMENT[i - 1]]}
                value={filter[key]}
                onChange={(value) => change(key, value)}
              />
            ))}
          </div>
          {filtered && (
            <p className="picker-filter-reset">
              <span>Hanya gambar dengan hirarki ini. Gambar tanpa hirarki tidak ikut tampil.</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFilter(initialFilter())
                  setPage(1)
                }}
              >
                Hapus filter
              </Button>
            </p>
          )}
        </>
      )}
      {list.error && (
        <ErrorNote>
          Gagal memuat gambar: {errorText(list.error)}{' '}
          <Button variant="outline" size="sm" onClick={list.refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      )}
      <div className="picker-grid">
        {rows.map((image) => (
          <AntButton
            key={image.id}
            type="text"
            className="pick"
            onClick={() => {
              onPick(image)
              onClose()
            }}
          >
            <div className="pick-frame">
              <img src={image.url} alt="" loading="lazy" className="pick-image" />
            </div>
            <p className="pick-name">{image.name}</p>
            {category === 'question' && (
              <p className="pick-path" title={hierarchyText(image) || undefined}>
                {hierarchyText(image) || 'Tanpa hirarki'}
              </p>
            )}
          </AntButton>
        ))}
        {list.loading && !rows.length && <PageLoader compact label="Memuat gambar…" />}
      </div>
      {!list.loading && !rows.length && !list.error && (
        <p className="picker-empty">
          {filtered || search
            ? 'Tidak ada gambar yang cocok. Coba ubah atau hapus filter.'
            : 'Belum ada gambar. Upload dulu di menu Image.'}
        </p>
      )}
      <DataPager
        page={page}
        pages={pages}
        size={PER_PAGE}
        total={total}
        note={list.loading ? 'Memuat…' : `${total} gambar`}
        onPage={setPage}
      />
    </Wrapper>
  )
}

export default function ImagePicker({ open, onClose, onPick, category, placement }) {
  return (
    <DataModal
      open={open}
      onClose={onClose}
      size="lg"
      title="Pilih gambar"
      description="Dari menu Image. Upload gambar baru di menu Image dulu."
    >
      {open && (
        <Gallery category={category} placement={placement} onPick={onPick} onClose={onClose} />
      )}
    </DataModal>
  )
}
