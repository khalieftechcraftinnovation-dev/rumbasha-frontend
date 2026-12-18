import dayjs from 'dayjs'
import styled from 'styled-components'

import DataTag from '@/shared/admin/components/DataTag'

import { CATEGORY_LABEL, formatSize, hierarchyText, usedText } from '../utils'

const FileCell = styled.span`
  gap: 12px;
  display: flex;
  align-items: center;
  .file-thumb {
    border-radius: 8px;
    width: 40px;
    height: 40px;
    background-color: ${({ theme }) => theme.colors.surface};
    object-fit: contain;
  }
  .file-name {
    display: block;
    font-weight: 600;
  }
  .file-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Line = styled.span`
  display: block;
`

const Small = styled.span`
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

export default function imageColumns({ actions }) {
  return [
    {
      title: 'File',
      render: (_, i) => (
        <FileCell>
          <img src={i.url} alt="" loading="lazy" className="file-thumb" />
          <span>
            <span className="file-name">{i.name}</span>
            <span className="file-meta">
              {i.file_name}
              {i.width && i.height ? ` · ${i.width}×${i.height}` : ''}
            </span>
          </span>
        </FileCell>
      )
    },
    {
      title: 'Kategori',
      render: (_, i) => <DataTag>{CATEGORY_LABEL[i.category] ?? i.category}</DataTag>
    },
    {
      title: 'Hirarki · Dipakai',
      className: 'col-muted',
      render: (_, i) => (
        <>
          <Line>{hierarchyText(i) || '—'}</Line>
          {usedText(i) && <Small>{usedText(i)}</Small>}
        </>
      )
    },
    { title: 'Ukuran', className: 'col-muted', render: (_, i) => formatSize(i.size_bytes) },
    {
      title: 'Diupload',
      className: 'col-muted',
      render: (_, i) =>
        [i.uploader?.name, i.created_at && dayjs(i.created_at).format('D MMM YYYY')]
          .filter(Boolean)
          .join(' · ')
    },
    { title: 'Aksi', align: 'right', render: (_, i) => actions(i) }
  ]
}
