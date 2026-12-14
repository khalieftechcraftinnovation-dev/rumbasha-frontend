import styled from 'styled-components'

import { RowActions } from '@/shared/admin/common'
import { subjectTone } from '@/shared/admin/subjects'
import * as db from '@/shared/store'
import { Icon, Status } from '@/shared/ui'

const TitleCell = styled.span`
  gap: 12px;
  display: flex;
  align-items: center;
  .subject-tile {
    border-radius: 8px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .subject-icon {
    width: 16px;
    height: 16px;
  }
  .material-title {
    max-width: 220px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

export default function materialColumns() {
  return [
    {
      head: 'Judul PDF',
      cell: (m) => {
        const [bg, color] = subjectTone(m.mapel)
        return (
          <TitleCell>
            <span className="subject-tile" style={{ background: bg, color }}>
              <Icon name="file-text" className="subject-icon" />
            </span>
            <span className="material-title">{m.title}</span>
          </TitleCell>
        )
      }
    },
    { head: 'Jenjang', className: 'col-small', cell: (m) => `${m.jenjang} ${m.kelas}` },
    { head: 'Mapel', cell: (m) => m.mapel },
    { head: 'Bidang › Bab', className: 'col-muted', cell: (m) => `${m.bidang} › ${m.bab}` },
    { head: 'Halaman', className: 'col-muted', cell: (m) => `${m.pages} hlm` },
    { head: 'Diubah', className: 'col-muted', cell: (m) => m.updated },
    {
      head: 'Status',
      cell: (m) => <Status tone={m.status === 'Publish' ? 'success' : 'muted'}>{m.status}</Status>
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (m) => (
        <RowActions
          what={`materi “${m.title}”`}
          editTo={`/admin/materials/${m.id}`}
          onDelete={() => db.remove('materials', m.id)}
        />
      )
    }
  ]
}
