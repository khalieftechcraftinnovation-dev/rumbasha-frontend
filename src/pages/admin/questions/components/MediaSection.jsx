import styled from 'styled-components'

import Block from '@/shared/admin/components/Block'
import { Button, Icon, Input, Select } from '@/shared/ui'
import { hover } from '@/styles/theme'

import TableEditor from './TableEditor'

const Wrapper = styled.div`
  gap: 12px;
  display: flex;
  flex-direction: column;
  .media {
    padding: 12px;
    border-radius: 16px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .media-head {
    gap: 8px;
    margin-bottom: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .media-kind {
    border-radius: 8px;
    gap: 6px;
    padding-inline: 8px;
    padding-block: 4px;
    display: inline-flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .media-kind-icon {
    width: 14px;
    height: 14px;
  }
  .media-tools {
    margin-left: auto;
    display: flex;
  }
  .media-tool {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.subtle};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
    &:disabled {
      opacity: 0.3;
    }
  }
  .media-tool-icon {
    width: 16px;
    height: 16px;
  }
  .media-remove {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.subtle};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.destructiveSoft};
        color: ${({ theme }) => theme.colors.destructive};
      }
    }
  }
  .media-image {
    border-radius: 12px;
    max-height: 160px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: #ffffff;
    object-fit: contain;
  }
  .media-caption {
    margin-top: 12px;
    height: 36px;
    font-size: 13px;
  }
  .media-add {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
  }
`

export default function MediaSection({ blocks, setBlocks, setPicker, imageSrc }) {
  const setBlock = (i, b) => setBlocks(blocks.map((old, k) => (k === i ? b : old)))
  const move = (i, d) => {
    const j = i + d
    if (j < 0 || j >= blocks.length) return
    const next = [...blocks]
    ;[next[i], next[j]] = [next[j], next[i]]
    setBlocks(next)
  }

  return (
    <Block
      title="Gambar & tabel"
      hint="Atur posisinya: di atas atau di bawah teks soal, dan urutannya."
    >
      <Wrapper>
        {blocks.map((b, i) => (
          <div key={i} className="media">
            <div className="media-head">
              <span className="media-kind">
                <Icon
                  name={b.kind === 'image' ? 'image-plus' : 'table-2'}
                  className="media-kind-icon"
                />{' '}
                {b.kind === 'image' ? 'Gambar' : 'Tabel'} {i + 1}
              </span>
              <Select
                aria-label="Posisi"
                value={b.position}
                onChange={(e) => setBlock(i, { ...b, position: e.target.value })}
                style={{ width: 170 }}
                options={[
                  { value: 'atas', label: 'Di atas teks soal' },
                  { value: 'bawah', label: 'Di bawah teks soal' }
                ]}
              />
              {b.kind === 'image' && (
                <Select
                  aria-label="Ukuran"
                  value={b.size}
                  onChange={(e) => setBlock(i, { ...b, size: e.target.value })}
                  style={{ width: 170 }}
                  options={[
                    { value: 'kecil', label: 'Kecil' },
                    { value: 'sedang', label: 'Sedang' },
                    { value: 'penuh', label: 'Lebar penuh' }
                  ]}
                />
              )}
              <span className="media-tools">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                  aria-label="Naikkan"
                  className="media-tool"
                >
                  <Icon name="arrow-up" className="media-tool-icon" />
                </button>
                <button
                  type="button"
                  disabled={i === blocks.length - 1}
                  onClick={() => move(i, 1)}
                  aria-label="Turunkan"
                  className="media-tool"
                >
                  <Icon name="arrow-down" className="media-tool-icon" />
                </button>
                <button
                  type="button"
                  onClick={() => setBlocks(blocks.filter((_, k) => k !== i))}
                  aria-label="Hapus"
                  className="media-remove"
                >
                  <Icon name="trash" className="media-tool-icon" />
                </button>
              </span>
            </div>
            {b.kind === 'image' ? (
              <img src={imageSrc(b.imageId)} alt="" className="media-image" />
            ) : (
              <TableEditor block={b} onChange={(next) => setBlock(i, next)} />
            )}
            <Input
              value={b.caption ?? ''}
              onChange={(e) => setBlock(i, { ...b, caption: e.target.value || undefined })}
              placeholder="Keterangan (opsional), mis. Gambar 1"
              className="media-caption"
            />
          </div>
        ))}
        <div className="media-add">
          <Button variant="outline" size="sm" onClick={() => setPicker({ target: 'block' })}>
            <Icon name="image-plus" /> Tambah gambar
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setBlocks([
                ...blocks,
                {
                  kind: 'table',
                  header: true,
                  position: 'bawah',
                  rows: [
                    ['x', 'y'],
                    ['1', ''],
                    ['2', '']
                  ]
                }
              ])
            }
          >
            <Icon name="table-2" /> Tambah tabel
          </Button>
        </div>
      </Wrapper>
    </Block>
  )
}
