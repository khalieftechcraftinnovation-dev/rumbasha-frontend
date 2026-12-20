import styled from 'styled-components'

import { FieldGrid, FInput, FInputNumber, FSelect, fullWidth } from '@/components/form'
import DataCard from '@/shared/admin/components/DataCard'
import PlacementFields from '@/shared/admin/components/PlacementFields'

import { DURATION, KIND_OPTIONS } from '../constants'

const FormCard = styled(DataCard)`
  padding: 24px;
  max-width: 760px;
  .info-section {
    margin-top: 20px;
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
`

export default function QuizInfoStep({ form }) {
  return (
    <FormCard>
      <FieldGrid>
        <FInput
          name="name"
          label="Nama quiz"
          style={fullWidth}
          maxLength={200}
          placeholder="Uji Kompetensi Matematika — Pecahan"
        />
        <FSelect
          name="type"
          label="Tipe"
          allowClear={false}
          showSearch={false}
          onChange={(type) => form.setFieldsValue({ duration_minutes: DURATION[type] })}
          options={KIND_OPTIONS}
        />
        <FInputNumber
          name="duration_minutes"
          label="Durasi (menit)"
          min={1}
          max={600}
          extra="Lama mengerjakan satu kali."
        />
        <FInputNumber
          name="coin_cost"
          label="Biaya coin"
          min={0}
          extra="0 = gratis untuk siswa berpaket."
        />
      </FieldGrid>
      <p className="info-section">Letak quiz</p>
      <PlacementFields form={form} required={3} />
    </FormCard>
  )
}
