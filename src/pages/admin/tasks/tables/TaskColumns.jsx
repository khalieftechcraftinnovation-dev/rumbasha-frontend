import styled from 'styled-components'

import DataStatus from '@/shared/admin/components/DataStatus'
import { taskTime } from '@/shared/admin/tasks'
import { Checkbox, cx } from '@/shared/ui'

const TaskText = styled.p`
  max-width: 560px;
  font-weight: 600;
  white-space: pre-line;
  overflow-wrap: anywhere;
  &.is-done {
    text-decoration-line: line-through;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Who = styled.span`
  display: block;
  .who-name {
    display: block;
    font-weight: 600;
  }
  .who-time {
    display: block;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Person = ({ name, at }) =>
  name || at ? (
    <Who>
      <span className="who-name">{name || '–'}</span>
      <span className="who-time">{taskTime(at)}</span>
    </Who>
  ) : (
    '–'
  )

// Hanya Admin yang mengubah status; Super Admin membuat dan memantau (FR-TSK-004)
export default function taskColumns({ canToggle, busyId, onToggle }) {
  return [
    ...(canToggle
      ? [
          {
            title: 'Selesai',
            width: 40,
            render: (_, t) => (
              <Checkbox
                aria-label={t.done ? 'Tandai belum selesai' : 'Tandai selesai'}
                checked={t.done}
                disabled={busyId === t.id}
                onChange={(e) => onToggle(t, e.target.checked)}
              />
            )
          }
        ]
      : []),
    {
      title: 'Task',
      render: (_, t) => <TaskText className={cx(t.done && 'is-done')}>{t.text}</TaskText>
    },
    {
      title: 'Status',
      render: (_, t) => (
        <DataStatus tone={t.done ? 'success' : 'warning'}>
          {t.done ? 'Selesai' : 'Menunggu'}
        </DataStatus>
      )
    },
    { title: 'Dibuat oleh', render: (_, t) => <Person name={t.createdBy} at={t.createdAt} /> },
    {
      title: 'Status diubah',
      render: (_, t) =>
        t.changedAt && t.changedAt !== t.createdAt ? (
          <Person name={t.changedBy} at={t.changedAt} />
        ) : (
          '–'
        )
    }
  ]
}
