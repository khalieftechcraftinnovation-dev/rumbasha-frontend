// Pengaturan Daily Quiz dari backend: poin per level, hadiah juara bulanan, jatah gratis, dan biaya coin.
import { App } from 'antd'
import { useState } from 'react'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { FForm, FieldGrid, FInputNumber, useForm, useFormSubmit } from '@/components/form'
import useFetch from '@/hooks/useFetch'
import { dailyQuizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import DataCard from '@/shared/admin/components/DataCard'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button, Icon } from '@/shared/ui'

import { rupiahCoin } from '../utils'
import FragmentPair from './FragmentPair'

const Footer = styled.div`
  gap: 8px;
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
`

const Hint = styled.p`
  margin-bottom: 16px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.subtle};
`

const FIELDS = [
  ['easy', 'Poin soal benar · Mudah', 1000],
  ['medium', 'Poin soal benar · Sedang', 1000],
  ['hard', 'Poin soal benar · Sulit', 1000],
  ['rank_1', 'Hadiah juara 1 (coin)', 1000000],
  ['rank_2', 'Hadiah juara 2 (coin)', 1000000],
  ['rank_3', 'Hadiah juara 3 (coin)', 1000000],
  ['free_per_day', 'Daily Quiz gratis per hari', 100],
  ['coin_cost', 'Biaya coin setelah jatah habis', 1000000]
]

const toValues = (s) => ({
  ...s.points,
  ...s.prize_coins,
  free_per_day: s.free_per_day,
  coin_cost: s.coin_cost
})

const toPayload = (v) => ({
  points: { easy: v.easy, medium: v.medium, hard: v.hard },
  prize_coins: { rank_1: v.rank_1, rank_2: v.rank_2, rank_3: v.rank_3 },
  free_per_day: v.free_per_day,
  coin_cost: v.coin_cost
})

// Nama field error backend (points.easy, prize_coins.rank_1) -> nama field di form
const formField = (field) => String(field ?? '').replace(/^(points|prize_coins)\./, '')

function Editor({ settings, onClose, onSaved }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  const submit = async (v) => {
    setError(null)
    setSaving(true)
    try {
      await dailyQuizService.updateSettings(toPayload(v))
      message.success('Pengaturan Daily Quiz disimpan.')
      onSaved()
      onClose()
    } catch (e) {
      const known = FIELDS.map(([name]) => name)
      const fields = []
      const rest = []
      ;(e.errors ?? []).forEach((x) => {
        const name = formField(x.field)
        if (known.includes(name)) fields.push({ name, errors: [x.message] })
        else rest.push(x.message)
      })
      form.setFields(fields)
      setError(rest.length ? rest.join(' ') : fields.length ? null : e.message)
      setSaving(false)
    }
  }

  const { run, formProps } = useFormSubmit(form, submit)
  return (
    <FForm form={form} initialValues={toValues(settings)} {...formProps}>
      <Hint>
        Jatah dan biaya langsung berlaku. Poin dipakai untuk Daily Quiz yang dikumpulkan setelah
        diubah. Hadiah memakai nilai pada hari terakhir bulan (23:59 WIB).
      </Hint>
      <FieldGrid>
        {FIELDS.map(([name, label, max]) => (
          <FInputNumber
            key={name}
            name={name}
            label={label}
            min={0}
            max={max}
            precision={0}
            rules={[{ required: true, message: `${label} wajib diisi` }]}
          />
        ))}
      </FieldGrid>
      {error && <ErrorNote>{error}</ErrorNote>}
      <Footer>
        <Button variant="outline" onClick={onClose}>
          Batal
        </Button>
        <Button onClick={run} disabled={saving}>
          {saving ? 'Menyimpan…' : 'Simpan'}
        </Button>
      </Footer>
    </FForm>
  )
}

export default function DailySettingsCard() {
  const settings = useFetch(() => dailyQuizService.getSettings(), [])
  const [editing, setEditing] = useState(false)
  const s = settings.data

  return (
    <DataCard className="board">
      <div className="board-head">
        <p className="board-name">Daily Quiz</p>
        <Button variant="secondary" size="sm" disabled={!s} onClick={() => setEditing(true)}>
          <Icon name="pencil" /> Edit
        </Button>
      </div>
      {settings.loading && <PageLoader compact label="Memuat…" />}
      {settings.error && (
        <ErrorNote>
          Gagal memuat: {errorText(settings.error)}{' '}
          <Button variant="outline" size="sm" onClick={settings.refetch}>
            Coba lagi
          </Button>
        </ErrorNote>
      )}
      {s && (
        <dl className="board-rules">
          {[
            ['Periode', 'Bulanan (WIB)'],
            ['Poin', `${s.points.easy} / ${s.points.medium} / ${s.points.hard} per soal benar`],
            [
              'Hadiah',
              [s.prize_coins.rank_1, s.prize_coins.rank_2, s.prize_coins.rank_3]
                .map(rupiahCoin)
                .join(' / ')
            ],
            ['Gratis', `${s.free_per_day} quiz per hari`],
            ['Biaya', s.coin_cost ? `${rupiahCoin(s.coin_cost)} per quiz` : 'Selalu gratis']
          ].map(([term, value]) => (
            <FragmentPair key={term} term={term} value={value} />
          ))}
        </dl>
      )}
      <DataModal open={editing} onClose={() => setEditing(false)} title="Pengaturan Daily Quiz">
        {editing && s && (
          <Editor settings={s} onClose={() => setEditing(false)} onSaved={settings.refetch} />
        )}
      </DataModal>
    </DataCard>
  )
}
