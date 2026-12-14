import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { RowActions, Tag } from '@/shared/admin/common'
import { LEVEL_TONE } from '@/shared/admin/subjects'
import * as db from '@/shared/store'
import { Status } from '@/shared/ui'

const Clamp = styled.span`
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`

const MediaCount = styled.span`
  margin-left: 4px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const Path = styled.span`
  display: block;
  color: ${({ theme }) => theme.colors.ink};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const Chapter = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export default function questionColumns() {
  return [
    { head: 'Kode', className: 'col-nowrap col-muted', cell: (s) => s.code },
    {
      head: 'Pertanyaan',
      className: 'col-question',
      cell: (s) => (
        <Clamp>
          <MathText text={s.detail?.prompt ?? s.text} />
        </Clamp>
      )
    },
    {
      head: 'Tipe',
      cell: (s) => (
        <>
          <Tag>{s.type}</Tag>
          {s.media > 0 && <MediaCount>+{s.media} media</MediaCount>}
        </>
      )
    },
    {
      head: 'Hirarki',
      className: 'col-note col-muted',
      cell: (s) => (
        <>
          <Path>
            {s.mapel} › {s.bidang}
          </Path>
          <Chapter>{s.bab}</Chapter>
        </>
      )
    },
    {
      head: 'Level',
      cell: (s) => <Status tone={LEVEL_TONE[s.level] ?? 'muted'}>{s.level}</Status>
    },
    { head: 'Dipakai di', className: 'col-muted', cell: (s) => s.usedIn },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      cell: (s) => (
        <RowActions
          what={`soal ${s.code}`}
          editTo={`/admin/questions/${s.id}`}
          onDelete={() => db.remove('questions', s.id)}
        />
      )
    }
  ]
}
