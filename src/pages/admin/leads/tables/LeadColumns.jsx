import { Button } from 'antd'
import styled from 'styled-components'

import DataStatus from '@/shared/admin/components/DataStatus'
import DataTag from '@/shared/admin/components/DataTag'
import { Icon } from '@/shared/ui'

const LeadName = styled.span`
  display: block;
  font-weight: 600;
`

const LeadPhone = styled.span`
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const WhatsAppBox = styled.span`
  .wa-button.ant-btn {
    height: 32px;
    gap: 6px;
    border-radius: 16px;
    padding-inline: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .wa-button.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.successInk};
    filter: brightness(0.95);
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
      title: 'Nama',
      render: (_, l) => (
        <>
          <LeadName>{l.name}</LeadName>
          <LeadPhone>{l.phone}</LeadPhone>
        </>
      )
    },
    { title: 'Sekolah', className: 'col-muted', render: (_, l) => l.school || '—' },
    {
      title: 'Jenjang',
      className: 'col-muted',
      render: (_, l) => `${l.jenjang} · Kelas ${l.kelas}`
    },
    { title: 'Sumber', render: (_, l) => <DataTag>{l.source}</DataTag> },
    {
      title: 'Skor trial',
      render: (_, l) =>
        l.score === '' ? '—' : <DataStatus tone={scoreTone(+l.score)}>{l.score}</DataStatus>
    },
    { title: 'Masuk', className: 'col-muted', render: (_, l) => l.date },
    {
      title: 'Aksi',
      align: 'right',
      render: (_, l) => (
        <WhatsAppBox>
          <Button
            type="text"
            className="wa-button"
            href={waLink(l)}
            target="_blank"
            rel="noreferrer"
            icon={<Icon name="message-circle" className="wa-icon" />}
          >
            WhatsApp
          </Button>
        </WhatsAppBox>
      )
    }
  ]
}
