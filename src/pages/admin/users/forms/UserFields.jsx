// Field akun user yang dipakai bersama: form tambah/edit dan drawer koreksi hasil import.
import dayjs from 'dayjs'

import { FDate, FieldGrid, FInput, FPassword, FSelect, FSwitch } from '@/components/form'

import { ROLE_LABEL } from '../constants'

const required = (label) => ({ required: true, message: `${label} wajib diisi` })

// Field opsional yang kosong dikirim sebagai null
const orNull = (value) => (typeof value === 'string' ? value.trim() || null : (value ?? null))

/** Nilai form -> payload backend (tanpa role & password, yang ditambahkan pemanggil). */
export const toPayload = (v) => {
  const student = v.role === 'student'
  const studentOnly = (value) => (student ? orNull(value) : null)
  return {
    username: v.username.trim(),
    name: v.name.trim(),
    email: orNull(v.email),
    phone: orNull(v.phone),
    status: v.status ? 'active' : 'inactive',
    join_date: v.join_date,
    end_date: orNull(v.end_date),
    branch_id: v.role === 'super_admin' ? null : v.branch_id,
    education_level_id: studentOnly(v.education_level_id),
    grade_id: studentOnly(v.grade_id),
    school_origin: studentOnly(v.school_origin),
    target_school: studentOnly(v.target_school),
    date_of_birth: studentOnly(v.date_of_birth),
    parent_phone: studentOnly(v.parent_phone)
  }
}

/** Satu baris payload (hasil import) -> nilai awal form. */
export const rowToValues = (row) => ({
  role: row.role ?? 'student',
  status: row.status !== 'inactive',
  name: row.name ?? '',
  username: row.username ?? '',
  email: row.email ?? '',
  phone: row.phone ?? '',
  password: row.password ?? '',
  join_date: row.join_date?.slice(0, 10) || dayjs().format('YYYY-MM-DD'),
  end_date: row.end_date?.slice(0, 10) ?? '',
  branch_id: row.branch_id ?? undefined,
  education_level_id: row.education_level_id ?? undefined,
  grade_id: row.grade_id ?? undefined,
  school_origin: row.school_origin ?? '',
  target_school: row.target_school ?? '',
  date_of_birth: row.date_of_birth?.slice(0, 10) ?? '',
  parent_phone: row.parent_phone ?? ''
})

/**
 * mode: 'new' (akun baru), 'edit' (akun yang sudah ada), 'import' (koreksi baris hasil import).
 * Pilihan cabang/jenjang/kelas dan nilai role (useWatch) disediakan pemanggil,
 * karena pemanggil juga yang menampilkan error pemuatannya.
 */
export default function UserFields({
  form,
  mode,
  roles,
  role,
  branches,
  levels,
  grades,
  levelId,
  lockStatus
}) {
  const editing = mode === 'edit'
  const roleOptions = roles.map((value) => ({ value, label: ROLE_LABEL[value] }))

  return (
    <FieldGrid>
      <FSelect
        name="role"
        label="Role"
        allowClear={false}
        showSearch={false}
        disabled={editing}
        options={roleOptions}
      />
      <FSwitch name="status" label="Akun aktif" disabled={lockStatus} />
      <FInput name="name" label="Nama lengkap" rules={[required('Nama lengkap')]} />
      <FInput
        name="username"
        label="Username"
        autoComplete="off"
        autoCapitalize="none"
        normalize={(value) => value.toLowerCase()}
        extra="3–30 karakter: huruf kecil, angka, titik, garis bawah."
        rules={[
          required('Username'),
          { pattern: /^[a-z0-9._]{3,30}$/, message: 'Format username belum sesuai' }
        ]}
      />
      <FInput
        name="email"
        label="Email"
        type="email"
        rules={[{ type: 'email', message: 'Email belum valid' }]}
      />
      <FInput name="phone" label="No. WhatsApp" inputMode="tel" />
      <FPassword
        name="password"
        label={editing ? 'Kata sandi baru' : 'Kata sandi awal'}
        autoComplete="new-password"
        extra={editing ? 'Kosongkan kalau tidak diganti.' : 'Minimal 8 karakter.'}
        rules={[
          ...(mode === 'new' ? [required('Kata sandi')] : []),
          { min: 8, max: 72, message: 'Kata sandi 8–72 karakter' }
        ]}
      />
      {role !== 'super_admin' && (
        <FSelect
          name="branch_id"
          label="Cabang"
          allowClear={false}
          options={branches.options}
          rules={[required('Cabang')]}
        />
      )}
      <FDate
        name="join_date"
        label="Tanggal bergabung"
        allowClear={false}
        rules={[required('Tanggal bergabung')]}
      />
      <FDate
        name="end_date"
        label="Tanggal berakhir"
        extra="Lewat tanggal ini akun tidak bisa login."
        dependencies={['join_date']}
        rules={[
          {
            validator: (_, value) =>
              value && value < form.getFieldValue('join_date')
                ? Promise.reject(new Error('Tidak boleh sebelum tanggal bergabung'))
                : Promise.resolve()
          }
        ]}
      />
      {role === 'student' && (
        <>
          <FSelect
            name="education_level_id"
            label="Jenjang"
            allowClear={false}
            options={levels.options}
            rules={[required('Jenjang')]}
          />
          <FSelect
            name="grade_id"
            label="Kelas"
            allowClear={false}
            loading={grades.loading}
            disabled={!levelId}
            options={grades.options}
            rules={[required('Kelas')]}
          />
          <FDate name="date_of_birth" label="Tanggal lahir" max={dayjs().format('YYYY-MM-DD')} />
          <FInput name="parent_phone" label="No. HP orang tua" inputMode="tel" />
          <FInput name="school_origin" label="Asal sekolah" />
          <FInput name="target_school" label="Sekolah tujuan" />
        </>
      )}
    </FieldGrid>
  )
}
