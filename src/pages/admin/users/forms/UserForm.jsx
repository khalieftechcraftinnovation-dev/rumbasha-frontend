import { App } from 'antd'
import dayjs from 'dayjs'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { FForm, useForm, useFormSubmit, useWatch } from '@/components/form'
import { useAuth } from '@/context/AuthContext'
import { userService } from '@/services'
import DataCard from '@/shared/admin/components/DataCard'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import { errorText, manageableRoles, ROLE_LABEL } from '../constants'
import { useBranchOptions, useGradeOptions, useLevelOptions } from '../useMasterOptions'
import UserFields, { toPayload } from './UserFields'

const Wrapper = styled.div`
  .form-actions {
    gap: 8px;
    margin-bottom: 16px;
    display: flex;
    justify-content: flex-end;
  }
  .form-card {
    padding: 24px;
  }
`

export default function UserEditor({ record }) {
  const navigate = useNavigate()
  const { user: me } = useAuth()
  const { message } = App.useApp()
  const [form] = useForm()
  const role = useWatch('role', form) ?? record?.role ?? 'student'
  const levelId = useWatch('education_level_id', form) ?? record?.education_level?.id
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  const branches = useBranchOptions()
  const levels = useLevelOptions()
  const grades = useGradeOptions(levelId)
  const optionError = branches.error || levels.error || grades.error

  const roles = record ? Object.keys(ROLE_LABEL) : manageableRoles(me)

  // Error validasi backend ditempel ke field-nya (mis. users[0].username -> username)
  const showError = ({ errors, message: fallback }) => {
    const known = Object.keys(form.getFieldsValue(true))
    const fields = []
    const rest = []
    errors.forEach((e) => {
      const name = String(e.field ?? '').replace(/^users\[\d+\]\./, '')
      if (known.includes(name)) fields.push({ name, errors: [e.message] })
      else rest.push(e.message)
    })
    form.setFields(fields)
    if (rest.length) setError(rest.join(' '))
    else if (!fields.length) setError(fallback)
  }

  const submit = async (values) => {
    setError(null)
    setSaving(true)
    const payload = toPayload(values)
    try {
      if (record) {
        // Password kosong = tidak diganti
        await userService.update(record.id, {
          ...payload,
          ...(values.password ? { password: values.password } : {})
        })
      } else {
        await userService.create({
          users: [{ ...payload, role: values.role, password: values.password }]
        })
      }
      message.success(record ? 'Perubahan disimpan.' : 'Akun dibuat.')
      navigate('/admin/users')
    } catch (e) {
      showError(e)
      setSaving(false)
    }
  }

  const { run, formProps } = useFormSubmit(form, submit)
  return (
    <FForm
      form={form}
      {...formProps}
      onValuesChange={(changed) => {
        if ('education_level_id' in changed) form.setFieldValue('grade_id', undefined)
      }}
      initialValues={{
        role: record?.role ?? 'student',
        status: record ? record.status === 'active' : true,
        name: record?.name ?? '',
        username: record?.username ?? '',
        email: record?.email ?? '',
        phone: record?.phone ?? '',
        password: '',
        join_date: record ? (record.join_date?.slice(0, 10) ?? '') : dayjs().format('YYYY-MM-DD'),
        end_date: record?.end_date?.slice(0, 10) ?? '',
        branch_id: record?.branch?.id,
        education_level_id: record?.education_level?.id,
        grade_id: record?.grade?.id,
        school_origin: record?.school_origin ?? '',
        target_school: record?.target_school ?? '',
        date_of_birth: record?.date_of_birth?.slice(0, 10) ?? '',
        parent_phone: record?.parent_phone ?? ''
      }}
    >
      <Wrapper className="page-content">
        <div className="form-actions">
          <Button variant="ghost" to="/admin/users">
            Batal
          </Button>
          <Button onClick={run} disabled={saving}>
            {saving ? 'Menyimpan…' : record ? 'Simpan perubahan' : 'Buat akun'}
          </Button>
        </div>
        {error && <ErrorNote>{error}</ErrorNote>}
        {optionError && (
          <ErrorNote>Gagal memuat pilihan cabang/kelas: {errorText(optionError)}</ErrorNote>
        )}
        <DataCard className="form-card">
          <UserFields
            form={form}
            mode={record ? 'edit' : 'new'}
            roles={roles}
            role={role}
            branches={branches}
            levels={levels}
            grades={grades}
            levelId={levelId}
            lockStatus={record?.id === me?.id}
          />
        </DataCard>
      </Wrapper>
    </FForm>
  )
}
