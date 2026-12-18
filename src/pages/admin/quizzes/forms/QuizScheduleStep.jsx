import styled from 'styled-components'

import { FDatePicker, FieldGrid, FInput, fullWidth } from '@/components/form'
import DataCard from '@/shared/admin/components/DataCard'
import { randomCode } from '@/shared/admin/quizCode'
import { Icon } from '@/shared/ui'

const FormCard = styled(DataCard)`
  padding: 24px;
  max-width: 760px;
  .summary {
    padding: 16px;
    border-radius: 16px;
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.sidebar};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .summary-name {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
`

export default function QuizScheduleStep({ form, info, session, picked }) {
  return (
    <FormCard>
      <FieldGrid>
        <FDatePicker
          name="startsAt"
          label="Dibuka"
          showTime={{ format: 'HH:mm' }}
          format="DD MMM YYYY HH:mm"
          extra={
            session
              ? 'Siswa bisa memasukkan kode mulai jam ini.'
              : 'Kosongkan untuk langsung tersedia.'
          }
        />
        <FDatePicker
          name="endsAt"
          label="Ditutup"
          showTime={{ format: 'HH:mm' }}
          format="DD MMM YYYY HH:mm"
        />
        {session && (
          <FInput
            name="accessCode"
            label="Kode akses"
            style={fullWidth}
            extra="6 huruf/angka, dibagikan tutor sebelum sesi."
            normalize={(val) => (val ?? '').toUpperCase().slice(0, 6)}
            addonAfter={
              <span
                role="button"
                style={{ cursor: 'pointer' }}
                onClick={() => form.setFieldsValue({ accessCode: randomCode() })}
              >
                <Icon name="refresh-cw" /> Acak
              </span>
            }
            styles={{ input: { fontFamily: 'monospace', letterSpacing: '0.3em' } }}
          />
        )}
      </FieldGrid>
      <div className="summary">
        <p className="summary-name">{info.title || 'Tanpa nama'}</p>
        <p>
          {picked.length} soal · {info.durationMin} menit ·{' '}
          {info.subject === 'Semua' ? 'semua mapel' : info.subject} · {info.jenjang} kelas{' '}
          {info.grade}
          {info.coinCost ? ` · ${info.coinCost} coin` : ''}
        </p>
      </div>
    </FormCard>
  )
}
