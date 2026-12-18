// Form satu user hasil import: field yang sama dengan input manual; perubahan langsung dicatat ke daftar baris.
import { useEffect } from 'react'

import { FForm, useForm, useWatch } from '@/components/form'

import { useBranchOptions, useGradeOptions, useLevelOptions } from '../useMasterOptions'
import UserFields, { rowToValues, toPayload } from './UserFields'

/** Nilai form -> baris payload; password kosong berarti tidak diisi. */
export const toRow = (row, values) => {
  const next = { ...row, ...toPayload(values), role: values.role }
  if (values.password) next.password = values.password
  else delete next.password
  return next
}

export default function ImportRowForm({ row, roles, serverErrors, onChange }) {
  const [form] = useForm()
  const role = useWatch('role', form) ?? row.role ?? 'student'
  const levelId = useWatch('education_level_id', form) ?? row.education_level_id

  const branches = useBranchOptions()
  const levels = useLevelOptions()
  const grades = useGradeOptions(levelId)
  const optionError = branches.error || levels.error || grades.error

  // Tandai field yang bermasalah begitu form tampil: aturan form dulu, lalu error dari backend
  useEffect(() => {
    form
      .validateFields()
      .catch(() => {})
      .finally(() => {
        const known = Object.keys(form.getFieldsValue(true))
        form.setFields(
          serverErrors
            .filter((e) => known.includes(e.field))
            .map((e) => ({ name: e.field, errors: [e.message] }))
        )
      })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <FForm
      form={form}
      initialValues={rowToValues(row)}
      onValuesChange={(changed) => {
        if ('education_level_id' in changed) form.setFieldValue('grade_id', undefined)
        onChange(form.getFieldsValue(true))
      }}
    >
      {optionError && <p role="alert">Gagal memuat pilihan cabang/kelas.</p>}
      <UserFields
        form={form}
        mode="import"
        roles={roles}
        role={role}
        branches={branches}
        levels={levels}
        grades={grades}
        levelId={levelId}
      />
    </FForm>
  )
}
