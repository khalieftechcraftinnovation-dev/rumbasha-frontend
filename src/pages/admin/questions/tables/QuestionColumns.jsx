import dayjs from 'dayjs'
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

// Mapel sampai topik boleh turun baris (maks 3); teks lengkap ada di tooltip
const Path = styled.span`
  display: -webkit-box;
  color: ${({ theme }) => theme.colors.ink};
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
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

const HIERARCHY = ['subject', 'subject_field', 'chapter', 'subchapter', 'topic']

// Bentuk `media` di daftar belum dirinci Swagger: bisa daftar jenis ("image") atau penanda per jenis.
const mediaCount = (media) =>
  Array.isArray(media) ? media.length : Object.values(media ?? {}).filter(Boolean).length

const Stamp = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

// Nama admin di atas, waktu di bawah; admin yang dihapus/tidak ada tampil sebagai "—"
const audit = (by, at) => (
  <>
    <span>{(typeof by === 'string' ? by : by?.name) || '—'}</span>
    {at && <Stamp>{dayjs(at).format('D MMM YYYY, HH:mm')}</Stamp>}
  </>
)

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
      render: (_, s) => {
        const path = HIERARCHY.map((key) => s.placement?.[key]?.name)
          .filter(Boolean)
          .join(' › ')
        return (
          <>
            <Chapter>
              {[s.placement?.education_level?.name, s.placement?.grade?.name]
                .filter(Boolean)
                .join(' · ')}
            </Chapter>
            <Path title={path}>{path}</Path>
          </>
        )
      }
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
      title: 'Dibuat',
      className: 'col-muted col-nowrap',
      render: (_, s) => audit(s.created_by, s.created_at)
    },
    {
      title: 'Terakhir diubah',
      className: 'col-muted col-nowrap',
      render: (_, s) => audit(s.updated_by, s.updated_at)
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
