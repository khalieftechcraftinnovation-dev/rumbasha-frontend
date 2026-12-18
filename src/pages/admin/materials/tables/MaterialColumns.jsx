import dayjs from 'dayjs'
import styled from 'styled-components'

import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import { subjectTone } from '@/shared/admin/subjects'
import { Icon } from '@/shared/ui'

import { placementOf, STATUS_LABEL } from '../constants'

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

export default function materialColumns({ onDelete }) {
  return [
    {
      title: 'Judul PDF',
      render: (_, m) => {
        const [bg, color] = subjectTone(placementOf(m).subject?.name)
        return (
          <TitleCell>
            <span className="subject-tile" style={{ background: bg, color }}>
              <Icon name="file-text" className="subject-icon" />
            </span>
            <span className="material-title">{m.name}</span>
          </TitleCell>
        )
      }
    },
    {
      title: 'Jenjang',
      className: 'col-small',
      render: (_, m) =>
        [placementOf(m).education_level?.name, placementOf(m).grade?.name]
          .filter(Boolean)
          .join(' ') || '—'
    },
    { title: 'Mapel', render: (_, m) => placementOf(m).subject?.name ?? '—' },
    {
      title: 'Bidang › Bab',
      className: 'col-muted',
      render: (_, m) =>
        [placementOf(m).subject_field?.name, placementOf(m).chapter?.name]
          .filter(Boolean)
          .join(' › ') || '—'
    },
    {
      title: 'Halaman',
      className: 'col-muted',
      render: (_, m) => (m.file?.page_count ? `${m.file.page_count} hlm` : '—')
    },
    {
      title: 'Diubah',
      className: 'col-muted',
      render: (_, m) => {
        const at = m.updated_at ?? m.created_at
        return at ? dayjs(at).format('D MMM YYYY') : '—'
      }
    },
    {
      title: 'Status',
      render: (_, m) => (
        <DataStatus tone={m.status === 'published' ? 'success' : 'muted'}>
          {STATUS_LABEL[m.status] ?? m.status}
        </DataStatus>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, m) => (
        <DataActions
          what={`materi “${m.name}”`}
          editTo={`/admin/materials/${m.id}`}
          onDelete={() => onDelete(m)}
        />
      )
    }
  ]
}
