import styled from 'styled-components'

import { Tag } from '@/shared/admin/common'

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

const HierarchyText = styled.span`
  display: block;
`

const TagText = styled.span`
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

export default function imageColumns({ actions }) {
  return [
    {
      head: 'File',
      cell: (i) => (
        <FileCell>
          <img src={i.src} alt="" className="file-thumb" />
          <span>
            <span className="file-name">{i.file}</span>
            <span className="file-meta">
              IMG-{i.id} · {i.dim}
            </span>
          </span>
        </FileCell>
      )
    },
    { head: 'Kategori', cell: (i) => <Tag>{i.category}</Tag> },
    {
      head: 'Hirarki · Tag',
      className: 'col-muted',
      cell: (i) => (
        <>
          <HierarchyText>{i.hierarchy || '—'}</HierarchyText>
          {i.tags && <TagText>#{i.tags}</TagText>}
        </>
      )
    },
    { head: 'Ukuran', className: 'col-muted', cell: (i) => i.size },
    { head: 'Diupload', className: 'col-muted', cell: (i) => `${i.by} · ${i.date}` },
    { head: 'Aksi', headClassName: 'col-right', cell: actions }
  ]
}
