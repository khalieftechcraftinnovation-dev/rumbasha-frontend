import styled from 'styled-components'

import { Tag } from '@/shared/admin/common'
import * as db from '@/shared/store'
import { Avatar, Checkbox, cx, Status } from '@/shared/ui'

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
      head: 'Selesai',
      headClassName: 'col-check',
      cell: (t) => (
        <Checkbox
          aria-label="Tandai selesai"
          checked={t.done}
          onChange={(e) => db.update('tasks', t.id, { done: e.target.checked })}
        />
      )
    },
    {
      head: 'Task',
      cell: (t) => <TaskTitle className={cx(t.done && 'is-done')}>{t.title}</TaskTitle>
    },
    { head: 'Kategori', cell: (t) => <Tag>{t.category}</Tag> },
    {
      head: 'Untuk',
      cell: (t) => (
        <Assignee>
          <Avatar n={t.avatar} className="assignee-avatar" />
          {t.assignee}
        </Assignee>
      )
    },
    { head: 'Tenggat', className: 'col-muted', cell: (t) => t.due },
    {
      head: 'Prioritas',
      cell: (t) => <Status tone={PRIORITY[t.priority] ?? 'muted'}>{t.priority}</Status>
    },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (t) => <FromText>dari {t.from}</FromText>
    }
  ]
}
