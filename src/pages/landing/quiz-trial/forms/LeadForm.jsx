import { Select } from 'antd'
import { useState, useTransition } from 'react'

import { Button, Field, IconArrowRight, IconLock, Input } from '@/components/app-ui'
import { QUIZ_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'
import { GRADES, saveLead } from '@/services/quiz'

import { C } from '../constants'
import { Form, Privacy, Two } from '../styles'

const Req = () => <span style={{ color: C.destructive }}>*</span>

export default function LeadForm({ onDone }) {
  const { l } = useLocalized()
  const [data, setData] = useState({
    name: '',
    school: '',
    phone: '',
    jenjang: '',
    grade: '',
    source: 'trial'
  })
  const [errors, setErrors] = useState({})
  const [pending, startTransition] = useTransition()

  const set = (k, v) =>
    setData((d) => ({ ...d, [k]: v, ...(k === 'jenjang' ? { grade: '' } : {}) }))

  const submit = (e) => {
    e.preventDefault()
    startTransition(async () => {
      const res = await saveLead(data)
      setErrors(res.errors ?? {})
      if (res.ok) onDone({ id: res.id, name: res.name })
    })
  }

  const err = (k) => (errors[k] ? l(errors[k]) : undefined)

  return (
    <Form onSubmit={submit} noValidate>
      <Field
        label={
          <>
            {l(QUIZ_UI.name)} <Req />
          </>
        }
        htmlFor="lead-name"
        error={err('name')}
      >
        <Input
          id="lead-name"
          value={data.name}
          onChange={(e) => set('name', e.target.value)}
          autoComplete="name"
          placeholder={l(QUIZ_UI.namePh)}
          aria-invalid={!!errors.name || undefined}
          required
        />
      </Field>
      <Field label={l(QUIZ_UI.school)} htmlFor="lead-school" hint={l(QUIZ_UI.optional)}>
        <Input
          id="lead-school"
          value={data.school}
          onChange={(e) => set('school', e.target.value)}
          placeholder="SMPN 6 Surabaya"
          autoComplete="organization"
        />
      </Field>
      <Field
        label={
          <>
            {l(QUIZ_UI.phone)} <Req />
          </>
        }
        htmlFor="lead-phone"
        error={err('phone')}
        hint={errors.phone ? undefined : l(QUIZ_UI.phoneHint)}
      >
        <Input
          id="lead-phone"
          type="tel"
          inputMode="tel"
          value={data.phone}
          onChange={(e) => set('phone', e.target.value)}
          autoComplete="tel"
          placeholder="0812 3456 7890"
          aria-invalid={!!errors.phone || undefined}
          required
        />
      </Field>
      <Two>
        <Field
          label={
            <>
              {l(QUIZ_UI.level)} <Req />
            </>
          }
          htmlFor="lead-jenjang"
          error={err('jenjang')}
        >
          <Select
            id="lead-jenjang"
            showSearch
            optionFilterProp="label"
            value={data.jenjang || undefined}
            onChange={(v) => set('jenjang', v)}
            options={Object.keys(GRADES).map((j) => ({ value: j, label: j }))}
            placeholder={l(QUIZ_UI.choose)}
            status={errors.jenjang ? 'error' : undefined}
            aria-required
            style={{ width: '100%' }}
          />
        </Field>
        <Field
          label={
            <>
              {l(QUIZ_UI.grade)} <Req />
            </>
          }
          htmlFor="lead-grade"
          error={err('grade')}
        >
          <Select
            id="lead-grade"
            showSearch
            optionFilterProp="label"
            value={data.grade || undefined}
            onChange={(v) => set('grade', v)}
            options={(GRADES[data.jenjang] ?? []).map((g) => ({
              value: String(g),
              label: `${l(QUIZ_UI.gradeN)} ${g}`
            }))}
            placeholder={data.jenjang ? l(QUIZ_UI.choose) : l(QUIZ_UI.chooseLevelFirst)}
            disabled={!data.jenjang}
            status={errors.grade ? 'error' : undefined}
            aria-required
            style={{ width: '100%' }}
          />
        </Field>
      </Two>
      <Button
        type="submit"
        variant="accent"
        size="lg"
        block
        style={{ marginTop: 4 }}
        disabled={pending}
      >
        {pending ? l(QUIZ_UI.saving) : l(QUIZ_UI.start)} {!pending && <IconArrowRight />}
      </Button>
      <Privacy>
        <IconLock /> {l(QUIZ_UI.privacy)}
      </Privacy>
    </Form>
  )
}
