import styled from 'styled-components'

import { FDatePicker, FieldGrid, FInputNumber } from '@/components/form'
import DataCard from '@/shared/admin/components/DataCard'

const FormCard = styled(DataCard)`
  padding: 24px;
  max-width: 760px;
  .section {
    margin-top: 24px;
    margin-bottom: 4px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .section-hint {
    margin-bottom: 12px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .summary {
    padding: 16px;
    border-radius: 16px;
    margin-top: 24px;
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

const DATE_PROPS = { showTime: { format: 'HH:mm' }, format: 'DD MMM YYYY HH:mm' }

export default function QuizScheduleStep({ info, picked }) {
  return (
    <FormCard>
      <FieldGrid>
        <FDatePicker
          name="start_at"
          label="Dibuka"
          {...DATE_PROPS}
          extra="Waktu WIB. Siswa bisa memasukkan kode mulai jam ini."
        />
        <FDatePicker
          name="end_at"
          label="Ditutup"
          {...DATE_PROPS}
          extra="Selisih dengan jam dibuka minimal sepanjang durasi."
        />
      </FieldGrid>

      <p className="section">Poin leaderboard</p>
      <p className="section-hint">Poin per soal yang dijawab benar, menurut level soal.</p>
      <FieldGrid>
        <FInputNumber name={['points', 'easy']} label="Mudah" min={0} max={1000} />
        <FInputNumber name={['points', 'medium']} label="Sedang" min={0} max={1000} />
        <FInputNumber name={['points', 'hard']} label="Sulit" min={0} max={1000} />
      </FieldGrid>

      <p className="section">Hadiah coin juara</p>
      <p className="section-hint">
        Dibagikan otomatis pukul 23:59 WIB setelah quiz selesai. Isi 0 bila tanpa hadiah.
      </p>
      <FieldGrid>
        <FInputNumber name={['prize_coins', 'rank_1']} label="Juara 1" min={0} />
        <FInputNumber name={['prize_coins', 'rank_2']} label="Juara 2" min={0} />
        <FInputNumber name={['prize_coins', 'rank_3']} label="Juara 3" min={0} />
      </FieldGrid>

      <div className="summary">
        <p className="summary-name">{info.name || 'Tanpa nama'}</p>
        <p>
          {picked.length} soal · {info.duration_minutes} menit
          {info.coin_cost ? ` · ${info.coin_cost} coin` : ''}
        </p>
        <p>Kode akses dibuat otomatis saat quiz disimpan. Lihat di daftar quiz.</p>
      </div>
    </FormCard>
  )
}
