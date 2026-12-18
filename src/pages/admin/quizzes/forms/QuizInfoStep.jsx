import styled from 'styled-components'

import { FieldGrid, FInput, FInputNumber, FSelect, fullWidth, toOptions } from '@/components/form'
import DataCard from '@/shared/admin/components/DataCard'
import { MAPEL } from '@/shared/curriculum'

const FormCard = styled(DataCard)`
  padding: 24px;
  max-width: 760px;
`

const DURATION = { tryout: 120, daily: 10, rumath: 15, ujikom: 60 }

export default function QuizInfoStep({ form, info, setBab }) {
  return (
    <FormCard>
      <FieldGrid>
        <FInput
          name="title"
          label="Nama quiz"
          style={fullWidth}
          placeholder="Uji Kompetensi Matematika — Pecahan"
        />
        <FSelect
          name="kind"
          label="Tipe"
          allowClear={false}
          showSearch={false}
          onChange={(kind) =>
            form.setFieldsValue({
              durationMin: DURATION[kind],
              coinCost: kind === 'rumath' ? 50 : 0
            })
          }
          options={[
            { value: 'ujikom', label: 'Uji Kom' },
            { value: 'tryout', label: 'Tryout' },
            { value: 'daily', label: 'Daily Quiz (template)' },
            { value: 'rumath', label: 'RUMATH' }
          ]}
        />
        <FSelect
          name="subject"
          label="Mapel"
          allowClear={false}
          onChange={() => setBab('')}
          options={[
            { value: 'Semua', label: 'Semua mapel (tryout)' },
            ...MAPEL.map((m) => ({ value: m, label: m }))
          ]}
        />
        <FSelect
          name="jenjang"
          label="Jenjang"
          allowClear={false}
          showSearch={false}
          onChange={(j) => form.setFieldsValue({ grade: j === 'SD' ? 6 : 9 })}
          options={toOptions(['SD', 'SMP'])}
        />
        <FSelect
          name="grade"
          label="Kelas"
          allowClear={false}
          showSearch={false}
          options={(info.jenjang === 'SD' ? [4, 5, 6] : [7, 8, 9]).map((g) => ({
            value: g,
            label: `Kelas ${g}`
          }))}
        />
        <FInputNumber name="durationMin" label="Durasi (menit)" min={1} />
        <FInputNumber
          name="coinCost"
          label="Biaya coin"
          min={0}
          extra="0 = gratis untuk siswa berpaket."
        />
      </FieldGrid>
    </FormCard>
  )
}
