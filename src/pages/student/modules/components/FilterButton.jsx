import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { Button, Dialog, Field, Icon, Select } from '@/shared/ui'

import { link, mapelOptions, uniqueOf } from '../utils'
import ChoiceChips from './ChoiceChips'

const StepLabel = styled.span`
  gap: 8px;
  display: flex;
  align-items: center;
  .step-number {
    border-radius: 9999px;
    width: 20px;
    height: 20px;
    display: grid;
    font-size: 11px;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    font-weight: 700;
    place-items: center;
    color: ${({ theme }) => theme.colors.primary};
  }
`

const Trigger = styled(Button)`
  position: relative;
  .trigger-count {
    border-radius: 9999px;
    width: 20px;
    height: 20px;
    display: grid;
    font-size: 11px;
    background-color: ${({ theme }) => theme.colors.accent};
    place-items: center;
    color: #ffffff;
  }
`

const Fields = styled.div`
  gap: 12px;
  display: grid;
`

const GradeTitle = styled.p`
  margin-bottom: 8px;
  margin-top: 24px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`

const StatusTitle = styled.p`
  margin-bottom: 8px;
  margin-top: 20px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`

const STATUS = [
  ['', 'Semua'],
  ['belum', 'Belum dibuka'],
  ['dibuka', 'Sudah dibuka']
]

export default function FilterButton({ initial, materials, grades }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [f, setF] = useState(initial)
  const count = ['kelas', 'status', 'bidang', 'bab'].filter((k) => initial[k]).length
  const inMapel = f.mapel ? materials.filter((m) => m.mapel === f.mapel) : []
  const bidangs = uniqueOf(inMapel, 'bidang')
  const babs = uniqueOf(f.bidang ? inMapel.filter((m) => m.bidang === f.bidang) : inMapel, 'bab')
  const change = (patch) => setF((old) => ({ ...old, ...patch }))
  const label = (n, text) => (
    <StepLabel>
      <span className="step-number">{n}</span>
      {text}
    </StepLabel>
  )
  const apply = (reset) => {
    setOpen(false)
    const mapel = f.mapel || 'Semua'
    return navigate(
      link(
        reset
          ? { mapel }
          : { mapel, bidang: f.bidang, bab: f.bab, kelas: f.kelas, status: f.status }
      )
    )
  }
  const field = (n, text, key, options, all, disabled, clear) => (
    <Field label={label(n, text)} htmlFor={`f-${key}`}>
      <Select
        id={`f-${key}`}
        value={f[key]}
        disabled={disabled}
        placeholder={all}
        options={options}
        onChange={(e) =>
          change({ [key]: e.target.value, ...Object.fromEntries(clear.map((k) => [k, ''])) })
        }
      />
    </Field>
  )

  return (
    <>
      <Trigger
        variant="ghost"

        onClick={() => {
          setF(initial)
          setOpen(true)
        }}
      >
        <Icon name="sliders-horizontal" /> Filter
        {count > 0 && <span className="trigger-count">{count}</span>}
      </Trigger>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Filter PDF"
        description="Pilih dari mapel sampai topik"
        footer={
          <>
            <Button variant="outline" onClick={() => apply(true)}>
              Reset
            </Button>
            <Button onClick={() => apply(false)}>Terapkan</Button>
          </>
        }
      >
        <Fields>
          {field(1, 'Mapel', 'mapel', mapelOptions(materials), 'Semua mapel', false, [
            'bidang',
            'bab'
          ])}
          {field(2, 'Bidang materi', 'bidang', bidangs, 'Semua bidang', !f.mapel, ['bab'])}
          {field(3, 'Bab', 'bab', babs, 'Semua bab', !f.mapel, [])}
        </Fields>
        <GradeTitle>Kelas</GradeTitle>
        <ChoiceChips
          value={f.kelas}
          onChange={(kelas) => change({ kelas })}
          items={[['', 'Semua'], ...grades.map((g) => [g, `Kelas ${g}`])]}
        />
        <StatusTitle>Status</StatusTitle>
        <ChoiceChips value={f.status} onChange={(status) => change({ status })} items={STATUS} />
      </Dialog>
    </>
  )
}
