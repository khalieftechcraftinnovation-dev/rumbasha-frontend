import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import DataActions from '@/shared/admin/components/DataActions'
import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'

import { DIFFICULTY_LABEL, DIFFICULTY_TONE, TYPE_LABEL, USED_FOR_LABEL } from '../importQuestions'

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

// Bentuk `media` di daftar belum dirinci Swagger: bisa daftar jenis ("image") atau penanda per jenis.
const mediaCount = (media) =>
  Array.isArray(media) ? media.length : Object.values(media ?? {}).filter(Boolean).length

export default function questionColumns({ onDelete }) {
  return [
    { title: 'Kode', className: 'col-nowrap col-muted', render: (_, s) => s.code },
    {
      title: 'Pertanyaan',
      className: 'col-question',
      render: (_, s) => (
        <Clamp>
          <MathText text={s.question} />
        </Clamp>
      )
    },
    {
      title: 'Tipe',
      render: (_, s) => (
        <>
          <DataTag>{TYPE_LABEL[s.type] ?? s.type}</DataTag>
          {mediaCount(s.media) > 0 && <MediaCount>+{mediaCount(s.media)} media</MediaCount>}
        </>
      )
    },
    {
      title: 'Hirarki',
      className: 'col-note col-muted',
      render: (_, s) => (
        <>
          <Path>
            {[s.placement?.subject?.name, s.placement?.subject_field?.name]
              .filter(Boolean)
              .join(' › ')}
          </Path>
          <Chapter>
            {[
              s.placement?.education_level?.name,
              s.placement?.grade?.name,
              s.placement?.chapter?.name
            ]
              .filter(Boolean)
              .join(' · ')}
          </Chapter>
        </>
      )
    },
    {
      title: 'Level',
      render: (_, s) => (
        <DataStatus tone={DIFFICULTY_TONE[s.difficulty] ?? 'muted'}>
          {DIFFICULTY_LABEL[s.difficulty] ?? s.difficulty}
        </DataStatus>
      )
    },
    {
      title: 'Dipakai di',
      className: 'col-muted',
      render: (_, s) => (s.used_for ?? []).map((u) => USED_FOR_LABEL[u] ?? u).join(', ') || '—'
    },
    {
      title: 'Status',
      render: (_, s) => (
        <DataStatus tone={s.status === 'inactive' ? 'muted' : 'success'}>
          {s.status === 'inactive' ? 'Nonaktif' : 'Aktif'}
        </DataStatus>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, s) => (
        <DataActions
          what={`soal ${s.code}`}
          editTo={`/admin/questions/${s.id}`}
          onDelete={() => onDelete(s)}
        />
      )
    }
  ]
}
