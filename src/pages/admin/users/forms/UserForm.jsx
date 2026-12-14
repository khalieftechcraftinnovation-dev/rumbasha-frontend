import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import {
  FForm,
  FieldGrid,
  FInput,
  FSelect,
  FSwitch,
  toOptions,
  useForm,
  useWatch
} from '@/components/form'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { PACKAGES } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Card } from '@/shared/ui'

import { BRANCHES, ROLE_LABEL, SCHOOLS } from '../constants'

const Wrapper = styled.div`
  .form-actions {
    gap: 8px;
    margin-bottom: 16px;
    display: flex;
    justify-content: flex-end;
  }
  .form-card {
    padding: 24px;
    max-width: 760px;
  }
`

export default function UserEditor({ record }) {
  const navigate = useNavigate()
  const d = record?.detail
  const users = db.useDb('users')
  const [form] = useForm()
  const role = useWatch('role', form) ?? d?.role ?? 'siswa'
  const [error, setError] = useState(null)
  const submit = (f) => {
    if (!f.name.trim()) return setError('Nama lengkap wajib diisi.')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setError('Email belum valid.')
    if (users.some((u) => u.email === f.email && u.id !== record?.id))
      return setError('Email sudah dipakai akun lain.')
    if (f.password && f.password.length < 8) return setError('Kata sandi minimal 8 karakter.')
    const { active } = f
    const detail = {
      ...d,
      role,
      name: f.name.trim(),
      email: f.email,
      phone: f.phone || null,
      grade: role === 'siswa' ? Number(f.grade) : null,
      school: role === 'siswa' ? f.school || null : null,
      branch: f.branch,
      packageId: f.packageId ? Number(f.packageId) : null,
      active
    }
    const note =
      role === 'siswa'
        ? `Kelas ${detail.grade}${detail.school ? ` · ${detail.school}` : ''}`
        : detail.branch
    const row = {
      name: detail.name,
      email: detail.email,
      role: ROLE_LABEL[role],
      note,
      status: active ? 'Aktif' : 'Nonaktif',
      detail
    }
    if (record) db.update('users', record.id, row)
    else {
      const created = db.insert('users', { ...row, avatar: users.length % 16 })
      db.update('users', created.id, { detail: { ...detail, id: created.id } })
    }
    navigate('/admin/users')
    return null
  }
  return (
    <FForm
      form={form}
      onFinish={submit}
      initialValues={{
        role: d?.role ?? 'siswa',
        active: d?.active ?? true,
        name: d?.name ?? record?.name ?? '',
        email: d?.email ?? record?.email ?? '',
        phone: d?.phone ?? '',
        password: record ? '' : 'rumbasha123',
        grade: d?.grade ?? 7,
        school: d?.school ?? '',
        packageId: d?.packageId ?? undefined,
        branch: d?.branch ?? BRANCHES[0]
      }}
    >
      <Wrapper className="page-content">
        <div className="form-actions">
          <Button variant="ghost" to="/admin/users">
            Batal
          </Button>
          <Button type="submit">{record ? 'Simpan perubahan' : 'Buat akun'}</Button>
        </div>
        {error && <ErrorNote>{error}</ErrorNote>}
        <Card className="form-card">
          <FieldGrid>
            <FSelect
              name="role"
              label="Role"
              allowClear={false}
              showSearch={false}
              options={Object.entries(ROLE_LABEL)
                .filter(([k]) => k !== 'super' || d?.role === 'super')
                .map(([value, label]) => ({ value, label }))}
            />
            <FSwitch name="active" label="Akun aktif" />
            <FInput name="name" label="Nama lengkap" />
            <FInput name="email" label="Email" type="email" />
            <FInput name="phone" label="No. WhatsApp" inputMode="tel" />
            <FInput
              name="password"
              label={record ? 'Kata sandi baru' : 'Kata sandi awal'}
              autoComplete="new-password"
              extra={
                record
                  ? 'Kosongkan kalau tidak diganti.'
                  : 'Minimal 8 karakter. Siswa bisa menggantinya di Profil.'
              }
            />
            {role === 'siswa' && (
              <>
                <FSelect
                  name="grade"
                  label="Kelas"
                  allowClear={false}
                  showSearch={false}
                  options={Array.from({ length: 9 }, (_, i) => ({
                    value: i + 1,
                    label: `Kelas ${i + 1}`
                  }))}
                />
                <FInput name="school" label="Asal sekolah" list="sekolah" />
                <datalist id="sekolah">
                  {SCHOOLS.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
                <FSelect
                  name="packageId"
                  label="Paket"
                  placeholder="Belum ada"
                  options={PACKAGES.map((p) => ({ value: p.id, label: p.name }))}
                />
              </>
            )}
            <FSelect
              name="branch"
              label="Cabang"
              allowClear={false}
              showSearch={false}
              options={toOptions(BRANCHES)}
            />
          </FieldGrid>
        </Card>
      </Wrapper>
    </FForm>
  )
}
