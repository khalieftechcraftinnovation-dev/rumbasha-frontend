import styled from 'styled-components'

import { Tag } from '@/shared/admin/common'
import { Icon, Status } from '@/shared/ui'
import { hover } from '@/styles/theme'

const LeadName = styled.span`
  display: block;
  font-weight: 600;
`

const LeadPhone = styled.span`
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const WhatsApp = styled.a`
  border-radius: 16px;
  gap: 6px;
  padding-inline: 12px;
  height: 32px;
  display: inline-flex;
  font-size: 12px;
  line-height: ${1 / 0.75};
  background-color: ${({ theme }) => theme.colors.successSoft};
  font-weight: 600;
  align-items: center;
  color: ${({ theme }) => theme.colors.successInk};
  ${hover} {
    &:hover {
      filter: brightness(0.95);
    }
  }
  .wa-icon {
    width: 14px;
    height: 14px;
  }
`

const scoreTone = (s) => (s >= 70 ? 'success' : s >= 40 ? 'warning' : 'danger')

const waLink = (l) =>
  `https://wa.me/${l.phone.replace(/\D/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(`Halo ${l.name}, terima kasih sudah mencoba Rumbasha. Kami bantu jelaskan program yang cocok ya.`)}`

export default function leadColumns() {
  return [
    {
      head: 'Nama',
      cell: (l) => (
        <>
          <LeadName>{l.name}</LeadName>
          <LeadPhone>{l.phone}</LeadPhone>
        </>
      )
    },
    { head: 'Sekolah', className: 'col-muted', cell: (l) => l.school || '—' },
    { head: 'Jenjang', className: 'col-muted', cell: (l) => `${l.jenjang} · Kelas ${l.kelas}` },
    { head: 'Sumber', cell: (l) => <Tag>{l.source}</Tag> },
    {
      head: 'Skor trial',
      cell: (l) => (l.score === '' ? '—' : <Status tone={scoreTone(+l.score)}>{l.score}</Status>)
    },
    { head: 'Masuk', className: 'col-muted', cell: (l) => l.date },
    {
      head: 'Aksi',
      headClassName: 'col-right',
      className: 'col-right',
      cell: (l) => (
        <WhatsApp href={waLink(l)} target="_blank" rel="noreferrer">
          <Icon name="message-circle" className="wa-icon" />
          WhatsApp
        </WhatsApp>
      )
    }
  ]
}
