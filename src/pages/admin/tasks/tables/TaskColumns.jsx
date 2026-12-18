import styled from 'styled-components'

import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'
import * as db from '@/shared/store'
import { Avatar, Checkbox, cx } from '@/shared/ui'

const TaskTitle = styled.p`
  font-weight: 600;
  &.is-done {
    text-decoration-line: line-through;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Assignee = styled.span`
  gap: 8px;
  display: flex;
  align-items: center;
  .assignee-avatar {
    width: 28px;
    height: 28px;
  }
`

const FromText = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  text-align: right;
  color: ${({ theme }) => theme.colors.subtle};
`

const PRIORITY = { Tinggi: 'danger', Sedang: 'warning', Rendah: 'muted' }

export default function taskColumns() {
  return [
    {
      title: 'Selesai',
      width: 40,
      render: (_, t) => (
        <Checkbox
          aria-label="Tandai selesai"
          checked={t.done}
          onChange={(e) => db.update('tasks', t.id, { done: e.target.checked })}
        />
      )
    },
    {
      title: 'Task',
      render: (_, t) => <TaskTitle className={cx(t.done && 'is-done')}>{t.title}</TaskTitle>
    },
    { title: 'Kategori', render: (_, t) => <DataTag>{t.category}</DataTag> },
    {
      title: 'Untuk',
      render: (_, t) => (
        <Assignee>
          <Avatar n={t.avatar} className="assignee-avatar" />
          {t.assignee}
        </Assignee>
      )
    },
    { title: 'Tenggat', className: 'col-muted', render: (_, t) => t.due },
    {
      title: 'Prioritas',
      render: (_, t) => <DataStatus tone={PRIORITY[t.priority] ?? 'muted'}>{t.priority}</DataStatus>
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, t) => <FromText>dari {t.from}</FromText>
    }
  ]
}
