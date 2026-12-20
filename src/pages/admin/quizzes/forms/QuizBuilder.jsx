import { App } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { FForm, useForm, useWatch } from '@/components/form'
import { quizService } from '@/services'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { clearPlacementBelow, placementIds } from '@/shared/admin/components/PlacementFields'
import { up } from '@/styles/theme'

import BuilderHeader from '../components/BuilderHeader'
import PickedQuestions from '../components/PickedQuestions'
import QuestionBank from '../components/QuestionBank'
import { DEFAULT_POINTS, DURATION, fromWib, MAX_QUESTIONS, toPicked, toWib } from '../constants'
import QuizInfoStep from './QuizInfoStep'
import QuizScheduleStep from './QuizScheduleStep'

const PickStep = styled.div`
  gap: 20px;
  display: grid;
  ${up.xl} {
    grid-template-columns: minmax(0, 1fr) 420px;
  }
`

// Field yang ada di form, dan langkah tempat tiap field tampil.
const FORM_FIELDS = ['name', 'type', 'duration_minutes', 'coin_cost', 'placement']
const SCHEDULE_FIELDS = ['start_at', 'end_at', 'points', 'prize_coins']
const stepOf = (root) => (SCHEDULE_FIELDS.includes(root) ? 2 : 0)

const placementPayload = (placement = {}) =>
  Object.fromEntries(Object.entries(placement).filter(([, id]) => id))

export default function Builder({ record }) {
  const navigate = useNavigate()
  const { message } = App.useApp()
  const [form] = useForm()

  const initialValues = {
    name: record?.name ?? '',
    type: record?.type ?? 'uji_kom',
    duration_minutes: record?.duration_minutes ?? DURATION.uji_kom,
    coin_cost: record?.coin_cost ?? 0,
    placement: placementIds(record?.placement),
    start_at: fromWib(record?.start_at),
    end_at: fromWib(record?.end_at),
    points: { ...DEFAULT_POINTS, ...record?.points },
    prize_coins: { rank_1: 0, rank_2: 0, rank_3: 0, ...record?.prize_coins }
  }

  const [step, setStep] = useState(0)
  // Seluruh nilai form, termasuk field di langkah yang sedang tidak tampil.
  const info = useWatch((v) => v, { form, preserve: true }) ?? initialValues
  const [picked, setPicked] = useState(() =>
    [...(record?.questions ?? [])].sort((a, b) => (a.no ?? 0) - (b.no ?? 0)).map(toPicked)
  )
  const [checked, setChecked] = useState([])
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  // Error validasi backend untuk field di langkah lain, dipasang saat langkahnya tampil.
  const [fieldErrors, setFieldErrors] = useState([])

  useEffect(() => {
    const here = fieldErrors.filter((e) => e.step === step)
    if (here.length) form.setFields(here.map(({ name, errors }) => ({ name, errors })))
  }, [step, fieldErrors]) // eslint-disable-line react-hooks/exhaustive-deps

  const canNext =
    step === 0
      ? (info.name ?? '').trim().length > 2 && Boolean(info.placement?.subject_id)
      : step !== 1 || picked.length > 0

  const showErrors = ({ errors = [], message: fallback }) => {
    const mapped = []
    const rest = []
    errors.forEach((e) => {
      const path = String(e.field ?? '').split('.')
      if (FORM_FIELDS.includes(path[0]) || SCHEDULE_FIELDS.includes(path[0]))
        mapped.push({ name: path, errors: [e.message], step: stepOf(path[0]) })
      else rest.push(e.message)
    })
    setFieldErrors(mapped)
    if (mapped.length) setStep(Math.min(...mapped.map((e) => e.step)))
    if (rest.length) setError(rest.join(' '))
    else if (mapped.length) setError('Periksa kembali isian yang ditandai.')
    else setError(fallback)
    window.scrollTo(0, 0)
  }

  const save = async (publish) => {
    setError(null)
    setFieldErrors([])
    const v = form.getFieldsValue(true)
    if ((v.name ?? '').trim().length < 3) return setError('Nama quiz minimal 3 huruf.')
    if (!v.placement?.education_level_id || !v.placement?.grade_id || !v.placement?.subject_id)
      return setError('Jenjang, kelas, dan mapel wajib diisi.')
    if (!picked.length) return setError('Pilih minimal satu soal.')
    if (picked.length > MAX_QUESTIONS) return setError(`Maksimal ${MAX_QUESTIONS} soal per quiz.`)
    if (!(v.start_at && v.end_at)) return setError('Isi jam dibuka dan ditutup.')
    if (!v.end_at.isAfter(v.start_at)) return setError('Jam ditutup harus setelah jam dibuka.')

    const payload = {
      name: v.name.trim(),
      type: v.type,
      status: publish ? 'published' : 'draft',
      placement: placementPayload(v.placement),
      start_at: toWib(v.start_at),
      end_at: toWib(v.end_at),
      duration_minutes: v.duration_minutes,
      coin_cost: v.coin_cost ?? 0,
      total_questions: picked.length,
      question_ids: picked.map((p) => p.id),
      points: v.points,
      prize_coins: v.prize_coins
    }

    setSaving(true)
    try {
      if (record) await quizService.update(record.id, payload)
      else await quizService.create(payload)
      message.success(publish ? 'Quiz dipublish.' : 'Draf quiz disimpan.')
      navigate('/admin/quizzes')
    } catch (e) {
      showErrors(e)
      setSaving(false)
    }
    return null
  }

  return (
    <FForm
      form={form}
      initialValues={initialValues}
      component={false}
      onValuesChange={(changed) => clearPlacementBelow(form, changed)}
    >
      <BuilderHeader
        step={step}
        setStep={setStep}
        canNext={canNext}
        picked={picked}
        title={info.name}
        saving={saving}
        save={save}
      />
      {error && <ErrorNote>{error}</ErrorNote>}

      {step === 0 && <QuizInfoStep form={form} />}

      {step === 1 && (
        <PickStep>
          <PickedQuestions picked={picked} setPicked={setPicked} />
          <QuestionBank
            kind={info.type}
            placement={info.placement}
            checked={checked}
            setChecked={setChecked}
            picked={picked}
            setPicked={setPicked}
          />
        </PickStep>
      )}

      {step === 2 && <QuizScheduleStep info={info} picked={picked} />}
    </FForm>
  )
}
