import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { FForm, useForm, useWatch } from '@/components/form'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { randomCode } from '@/shared/admin/quizCode'
import * as db from '@/shared/store'
import { up } from '@/styles/theme'

import BuilderHeader from '../components/BuilderHeader'
import PickedQuestions from '../components/PickedQuestions'
import QuestionBank from '../components/QuestionBank'
import QuizInfoStep from './QuizInfoStep'
import QuizScheduleStep from './QuizScheduleStep'

const PickStep = styled.div`
  gap: 20px;
  display: grid;
  ${up.xl} {
    grid-template-columns: minmax(0, 1fr) 420px;
  }
`

const KIND = { daily: 'Daily Quiz', ujikom: 'Uji Kom', tryout: 'Tryout', rumath: 'RUMATH' }

export default function Builder({ record }) {
  const navigate = useNavigate()
  const initial = record?.detail
  const questions = db.useDb('questions')
  const seedBank = db.useDb('bank')
  const bank = useMemo(() => {
    const info = new Map(seedBank.map((b) => [b.id, b]))
    return questions.map((q) => ({
      id: q.id,
      prompt: q.detail?.prompt ?? q.text,
      subject: q.mapel,
      bab: q.bab,
      level: q.level,
      type: q.detail?.type,
      drill: info.get(q.id)?.drill ?? false,
      used: info.get(q.id)?.used ?? 0
    }))
  }, [questions, seedBank])
  const byId = useMemo(() => new Map(bank.map((b) => [b.id, b])), [bank])

  const [step, setStep] = useState(0)
  const [form] = useForm()
  const initialValues = {
    title: initial?.title ?? '',
    kind: initial?.kind ?? 'ujikom',
    subject: initial?.subject ?? 'Matematika',
    jenjang: initial?.jenjang ?? 'SMP',
    grade: initial?.grade ?? 9,
    durationMin: initial?.durationMin ?? 60,
    coinCost: initial?.coinCost ?? 0,
    startsAt: initial?.startsAt ? dayjs(initial.startsAt) : null,
    endsAt: initial?.endsAt ? dayjs(initial.endsAt) : null,
    accessCode: initial?.accessCode ?? ''
  }
  // Seluruh nilai form, termasuk field di langkah yang sedang tidak tampil.
  const info = useWatch((v) => v, { form, preserve: true }) ?? initialValues
  const [picked, setPicked] = useState(initial?.questionIds ?? [])
  const [checked, setChecked] = useState([])
  const [search, setSearch] = useState('')
  const [bab, setBab] = useState('')
  const [level, setLevel] = useState('')
  const [error, setError] = useState(null)

  const session = info.kind === 'ujikom' || info.kind === 'tryout'
  const inSubject = (b) => info.subject === 'Semua' || b.subject === info.subject
  const available = bank.filter(
    (b) =>
      !picked.includes(b.id) &&
      inSubject(b) &&
      (info.kind === 'rumath' ? b.type === 'isian' : !b.drill) &&
      (!bab || b.bab === bab) &&
      (!level || b.level === level) &&
      (!search || b.prompt.toLowerCase().includes(search.toLowerCase()))
  )
  const babs = [...new Set(bank.filter(inSubject).map((b) => b.bab))]
  const canNext = step === 0 ? info.title.trim().length > 2 : step !== 1 || picked.length > 0
  const save = (publish) => {
    const v = form.getFieldsValue(true)
    if (v.title.trim().length < 3) return setError('Nama quiz minimal 3 huruf.')
    if (!picked.length) return setError('Pilih minimal satu soal.')
    const iso = (d) => (d ? d.toISOString() : null)
    if (v.startsAt && v.endsAt && !v.endsAt.isAfter(v.startsAt))
      return setError('Jam ditutup harus setelah jam dibuka.')
    if (publish && session && !(v.startsAt && v.endsAt))
      return setError('Isi jam dibuka dan ditutup untuk sesi ini.')
    if (v.accessCode && v.accessCode.length < 6) return setError('Kode akses harus 6 karakter.')
    const code = session ? v.accessCode || (publish ? randomCode() : null) : null
    const status = publish ? 'aktif' : 'draft'
    const detail = {
      ...(initial ?? { createdBy: 'Rina Sari' }),
      ...v,
      questionIds: picked,
      startsAt: iso(v.startsAt),
      endsAt: iso(v.endsAt),
      accessCode: code,
      status
    }
    const row = {
      name: v.title.trim(),
      type: KIND[v.kind],
      mapel: v.subject === 'Semua' ? 'Semua mapel' : v.subject,
      jenjang: v.jenjang,
      count: picked.length,
      minutes: v.durationMin,
      code: session ? (code ?? 'Buat kode') : 'Otomatis',
      status: publish ? 'Publish' : 'Draft',
      detail
    }
    if (record) db.update('quizzes', record.id, row)
    else {
      const created = db.insert('quizzes', row)
      db.update('quizzes', created.id, { detail: { ...detail, id: created.id } })
    }
    navigate('/admin/quizzes')
    return null
  }

  return (
    <FForm form={form} initialValues={initialValues} component={false}>
      <BuilderHeader
        step={step}
        setStep={setStep}
        canNext={canNext}
        session={session}
        picked={picked}
        title={info.title}
        save={save}
      />
      {error && <ErrorNote>{error}</ErrorNote>}

      {step === 0 && <QuizInfoStep form={form} info={info} setBab={setBab} />}

      {step === 1 && (
        <PickStep>
          <PickedQuestions picked={picked} setPicked={setPicked} byId={byId} />
          <QuestionBank
            available={available}
            babs={babs}
            search={search}
            setSearch={setSearch}
            bab={bab}
            setBab={setBab}
            level={level}
            setLevel={setLevel}
            checked={checked}
            setChecked={setChecked}
            picked={picked}
            setPicked={setPicked}
          />
        </PickStep>
      )}

      {step === 2 && <QuizScheduleStep form={form} info={info} session={session} picked={picked} />}
    </FForm>
  )
}
