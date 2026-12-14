import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { CURRICULUM, MAPEL } from '@/shared/curriculum'
import { pageOfTopic, TOPICS } from '@/shared/student/pdf'
import { Button, Dialog, Field, Icon, Select } from '@/shared/ui'

import { link } from '../utils'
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
  ['dibuka', 'Sudah dibuka'],
  ['selesai', 'Selesai']
]

export default function FilterButton({ initial, materials, grades }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [f, setF] = useState(initial)
  const count = ['kelas', 'status', 'bidang', 'sub'].filter((k) => initial[k]).length
  const bidangs = f.mapel ? (CURRICULUM[f.mapel] ?? []) : []
  const babs = f.bidang
    ? (bidangs.find((b) => b.name === f.bidang)?.bab ?? [])
    : bidangs.flatMap((b) => b.bab)
  const subs = f.bab ? (babs.find((b) => b.name === f.bab)?.pdfs.map(([t]) => t) ?? []) : []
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
    if (!reset && f.sub && f.topik) {
      const m = materials.find((x) => x.bab === f.bab && x.title === f.sub)
      if (m) return navigate(`/student/modules/${m.id}?hal=${pageOfTopic(f.topik, m.pages)}`)
    }
    return navigate(
      link(
        reset
          ? { mapel }
          : { mapel, bidang: f.bidang, bab: f.bab, sub: f.sub, kelas: f.kelas, status: f.status }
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
            <Button onClick={() => apply(false)}>
              {f.sub && f.topik ? 'Buka topik' : 'Terapkan'}
            </Button>
          </>
        }
      >
        <Fields>
          {field(1, 'Mapel', 'mapel', MAPEL, 'Semua mapel', false, [
            'bidang',
            'bab',
            'sub',
            'topik'
          ])}
          {field(
            2,
            'Bidang materi',
            'bidang',
            bidangs.map((b) => b.name),
            'Semua bidang',
            !f.mapel,
            ['bab', 'sub', 'topik']
          )}
          {field(
            3,
            'Bab',
            'bab',
            babs.map((b) => b.name),
            'Semua bab',
            !f.mapel,
            ['sub', 'topik']
          )}
          {field(4, 'Subbab (PDF)', 'sub', subs, 'Semua subbab', !f.bab, ['topik'])}
          {field(5, 'Topik', 'topik', TOPICS, 'Semua topik', !f.sub, [])}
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
