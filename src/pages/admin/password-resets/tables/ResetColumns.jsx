import { Button } from 'antd'
import dayjs from 'dayjs'
import styled from 'styled-components'

import DataStatus from '@/shared/admin/components/DataStatus'
import { Icon } from '@/shared/ui'

import { STATUSES } from '../constants'

const Name = styled.span`
  display: block;
  font-weight: 600;
`

const Sub = styled.span`
  display: block;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const Actions = styled.span`
  display: inline-flex;
  gap: 8px;
`

/** Tautan WhatsApp bila kontak berupa nomor HP Indonesia. */
function waLink(contact) {
  if (!/^[\d\s+().-]{8,}$/.test(contact)) return null
  const digits = contact.replace(/\D/g, '').replace(/^0/, '62')
  return `https://wa.me/${digits}`
}

export default function resetColumns({ onResolve, onReject }) {
  return [
    {
      title: 'Pengguna',
      className: 'col-name',
      render: (_, r) => (
        <>
          <Name>{r.user?.name ?? r.identifier ?? '—'}</Name>
          <Sub>{r.user?.username}</Sub>
        </>
      )
    },
    {
      title: 'Kontak',
      className: 'col-nowrap',
      render: (_, r) => {
        if (!r.contact) return '—'
        const href = waLink(r.contact)
        return href ? (
          <a href={href} target="_blank" rel="noreferrer">
            {r.contact}
          </a>
        ) : (
          r.contact
        )
      }
    },
    { title: 'Pesan', className: 'col-note col-muted', render: (_, r) => r.note || '—' },
    {
      title: 'Dikirim',
      className: 'col-muted col-nowrap',
      render: (_, r) => (
        <>
          {r.created_at ? dayjs(r.created_at).format('D MMM YYYY, HH:mm') : '—'}
          {r.request_count > 1 && <Sub>Dikirim {r.request_count} kali</Sub>}
        </>
      )
    },
    {
      title: 'Status',
      render: (_, r) => (
        <>
          <DataStatus tone={STATUSES[r.status]?.tone}>
            {STATUSES[r.status]?.label ?? r.status}
          </DataStatus>
          <Sub>{r.resolved_by?.name}</Sub>
        </>
      )
    },
    {
      title: 'Aksi',
      align: 'right',
      className: 'col-nowrap',
      render: (_, r) =>
        r.status === 'pending' ? (
          <Actions>
            <Button size="small" type="primary" onClick={() => onResolve(r)}>
              <Icon name="key-round" /> Reset sandi
            </Button>
            <Button size="small" danger onClick={() => onReject(r)}>
              Tolak
            </Button>
          </Actions>
        ) : (
          '—'
        )
    }
  ]
}
