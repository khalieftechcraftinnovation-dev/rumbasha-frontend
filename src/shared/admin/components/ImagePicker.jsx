// Pilih gambar dari Image Library (backend). onPick menerima objek gambar ({ id, name, url, … }).
import { Button as AntButton } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import useFetch from '@/hooks/useFetch'
import { imageService } from '@/services'
import { Button, Input } from '@/shared/ui'
import { up } from '@/styles/theme'

import { errorText } from '../apiHelpers'
import DataModal from './DataModal'
import DataPager from './DataPager'
import ErrorNote from './ErrorNote'

const PER_PAGE = 12

const Wrapper = styled.div`
  .picker-search {
    margin-bottom: 12px;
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
  .picker-empty {
    padding-block: 24px;
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

function Gallery({ category, onPick, onClose }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const list = useFetch(
    () => imageService.list({ category, search: search || undefined, page, per_page: PER_PAGE }),
    [category, search, page]
  )
  const rows = list.data?.data ?? []
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / PER_PAGE))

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
          </AntButton>
        ))}
      </div>
      {!list.loading && !rows.length && !list.error && (
        <p className="picker-empty">Belum ada gambar. Upload dulu di menu Image.</p>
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

export default function ImagePicker({ open, onClose, onPick, category }) {
  return (
    <DataModal
      open={open}
      onClose={onClose}
      size="lg"
      title="Pilih gambar"
      description="Dari menu Image. Upload gambar baru di menu Image dulu."
    >
      {open && <Gallery category={category} onPick={onPick} onClose={onClose} />}
    </DataModal>
  )
}
