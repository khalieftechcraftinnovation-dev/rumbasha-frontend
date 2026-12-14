import { useEffect, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import { FForm, FInput, FSelect, toOptions, useForm, useWatch } from '@/components/form'
import { useDb } from '@/shared/store'
import { updateUser } from '@/shared/student/actions'
import { STATIC } from '@/shared/student/data'
import { Heading, StudentPage, TutorCard } from '@/shared/student/ui'
import { Avatar, Button, cx, Dialog, Icon } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  .details-heading {
    margin-bottom: 20px;
    display: none;
    ${up.lg} {
      display: block;
    }
  }
  .avatar-row {
    gap: 16px;
    display: flex;
    align-items: center;
  }
  .avatar-button {
    position: relative;
  }
  .avatar {
    width: 64px;
    height: 64px;
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.accentSoft};
  }
  .avatar-badge {
    border-radius: 9999px;
    width: 24px;
    height: 24px;
    bottom: calc(4px * -1);
    right: calc(4px * -1);
    display: grid;
    border-width: 2px;
    border-color: #ffffff;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primary};
    place-items: center;
    color: #ffffff;
  }
  .avatar-badge-icon {
    width: 12px;
    height: 12px;
  }
  .avatar-link {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .pair {
    gap: 16px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .parent {
    margin-top: 16px;
    padding-top: 20px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .parent-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .parent-sub {
    margin-bottom: 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .parent-fields {
    gap: 16px;
    display: flex;
    flex-direction: column;
  }
  .optional {
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .saved {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .submit {
    margin-top: 8px;
  }
  .avatar-grid {
    gap: 12px;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .avatar-option {
    padding: 2px;
    border-radius: 9999px;
  }
  .avatar-option.is-on {
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primary};
  }
  .avatar-full {
    width: 100%;
    height: 100%;
  }
`

export default function ProfileDetails() {
  const user = useDb('sUser')
  const [params] = useSearchParams()
  const { hash } = useLocation()
  const [avatar, setAvatar] = useState(user.avatar)
  const [form] = useForm()
  const jenjang = useWatch('jenjang', form) ?? user.jenjang
  const [picking, setPicking] = useState(() => Boolean(params.get('avatar')))
  const [saved, setSaved] = useState(false)
  const grades = jenjang === 'SD' ? [1, 2, 3, 4, 5, 6] : [7, 8, 9]

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  const initialValues = {
    name: user.name,
    email: user.email,
    phone: user.phone,
    jenjang: user.jenjang,
    grade: grades.includes(user.grade) ? user.grade : grades.at(-1),
    school: user.school,
    target: user.target,
    parentName: user.parent.name,
    parentRelation: user.parent.relation,
    parentPhone: user.parent.phone,
    parentEmail: user.parent.email
  }
  const submit = (f) => {
    updateUser({
      avatar,
      name: f.name.trim(),
      email: f.email.trim(),
      phone: f.phone,
      jenjang,
      grade: Number(f.grade),
      school: f.school,
      target: f.target,
      parent: {
        name: f.parentName,
        relation: f.parentRelation,
        phone: f.parentPhone,
        email: f.parentEmail
      }
    })
    setSaved(true)
  }
  return (
    <StudentPage title="Data diri" back="/student/profile" aside={<TutorCard />}>
      <Wrapper className="page-content">
        <Heading title="Data diri" className="details-heading" />
        <FForm
          form={form}
          initialValues={initialValues}
          onFinish={submit}
          onValuesChange={() => setSaved(false)}
          style={{ maxWidth: 560 }}
        >
          <div className="avatar-row">
            <button
              type="button"
              onClick={() => setPicking(true)}
              aria-label="Ganti avatar"
              className="avatar-button"
            >
              <Avatar n={avatar} className="avatar" />
              <span className="avatar-badge">
                <Icon name="pencil" className="avatar-badge-icon" />
              </span>
            </button>
            <button type="button" onClick={() => setPicking(true)} className="avatar-link">
              Ganti avatar
            </button>
          </div>
          <FInput
            name="name"
            label="Nama lengkap"
            rules={[{ required: true, message: 'Wajib diisi' }]}
          />
          <FInput
            name="email"
            label="Email"
            type="email"
            rules={[{ required: true, type: 'email', message: 'Email belum valid' }]}
          />
          <FInput name="phone" label="No. WhatsApp" inputMode="tel" placeholder="0812xxxxxxx" />
          <div className="pair">
            <FSelect
              name="jenjang"
              label="Jenjang"
              allowClear={false}
              showSearch={false}
              options={toOptions(['SD', 'SMP'])}
              onChange={(j) => form.setFieldsValue({ grade: j === 'SD' ? 6 : 9 })}
            />
            <FSelect
              name="grade"
              label="Kelas"
              allowClear={false}
              showSearch={false}
              options={grades.map((g) => ({ value: g, label: String(g) }))}
            />
          </div>
          <FSelect
            name="school"
            label="Asal sekolah"
            options={toOptions([...new Set([user.school, ...STATIC.schools].filter(Boolean))])}
          />
          <FInput
            name="target"
            label="Target sekolah"
            extra="Dipakai untuk rekomendasi tryout."
            placeholder="SMAN 5 Surabaya"
          />
          <div id="ortu" className="parent">
            <p className="parent-title">Kontak orang tua / wali</p>
            <p className="parent-sub">Untuk laporan belajar bulanan.</p>
            <div className="parent-fields">
              <FInput name="parentName" label="Nama" />
              <FSelect
                name="parentRelation"
                label="Hubungan"
                allowClear={false}
                showSearch={false}
                options={toOptions(['Ibu', 'Ayah', 'Wali', 'Kakak'])}
              />
              <FInput name="parentPhone" label="No. WhatsApp" inputMode="tel" />
              <FInput
                name="parentEmail"
                label={<span className="optional">Email (opsional)</span>}
                type="email"
                placeholder="email@contoh.com"
              />
            </div>
          </div>
          {saved && <p className="saved">Data diri tersimpan.</p>}
          <Button type="submit" size="lg" className="submit">
            Simpan
          </Button>
        </FForm>
        <Dialog
          open={picking}
          onClose={() => setPicking(false)}
          title="Pilih avatar"
          description="Pilih yang paling mirip kamu. Tekan Simpan untuk menyimpan."
          size="sm"
        >
          <div className="avatar-grid">
            {Array.from({ length: 16 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setAvatar(i)
                  setPicking(false)
                  setSaved(false)
                }}
                aria-label={`Avatar ${i + 1}`}
                className={cx('avatar-option', i === avatar && 'is-on')}
              >
                <Avatar n={i} className="avatar-full" />
              </button>
            ))}
          </div>
        </Dialog>
      </Wrapper>
    </StudentPage>
  )
}
