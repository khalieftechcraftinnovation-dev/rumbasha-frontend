import { App } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { FDate, FForm, FInput, useForm, useFormSubmit } from '@/components/form'
import { studentProfileService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { useStudentProfile } from '@/shared/student/profile'
import { Heading, StudentPage, TutorCard } from '@/shared/student/ui'
import { Avatar, Button, Dialog, Icon } from '@/shared/ui'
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
    border-color: ${({ theme }) => theme.colors.card};
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primaryFill};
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
  .avatar-actions {
    gap: 4px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .avatar-hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .avatar-remove {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.destructive};
  }
  .photo-preview {
    display: block;
    margin-inline: auto;
    border-radius: 9999px;
    width: 192px;
    height: 192px;
    object-fit: cover;
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.accentSoft};
  }
  .photo-preview-note {
    margin-top: 16px;
    text-align: center;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .locked {
    margin-top: 16px;
    padding-top: 20px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .state {
    color: ${({ theme }) => theme.colors.subtle};
  }
  .parent-actions {
    gap: 12px;
    display: flex;
    align-items: center;
  }
  .parent-clear {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructive};
  }
`

const PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/webp']
const PHOTO_MAX = 2 * 1024 * 1024
const today = () => new Date().toISOString().slice(0, 10)

/** Error validasi backend ditempel ke field-nya; yang tidak dikenal dikembalikan sebagai teks. */
function showErrors(form, error, map) {
  const fields = []
  const rest = []
  ;(error.errors ?? []).forEach((e) => {
    const name = map[e.field]
    if (name) fields.push({ name, errors: [e.message] })
    else rest.push(e.message)
  })
  form.setFields(fields)
  if (rest.length) return rest.join(' ')
  return fields.length ? null : error.message
}

export default function ProfileDetails() {
  const { user, loading, error: loadError, reload } = useStudentProfile()
  const { message } = App.useApp()
  const { hash } = useLocation()
  const fileInput = useRef(null)
  const [form] = useForm()
  const [parentForm] = useForm()
  const [saving, setSaving] = useState(false)
  const [parentSaving, setParentSaving] = useState(false)
  const [photoBusy, setPhotoBusy] = useState(false)
  const [error, setError] = useState(null)
  const [parentError, setParentError] = useState(null)
  const [photoError, setPhotoError] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    if (!preview) return
    return () => URL.revokeObjectURL(preview.url)
  }, [preview])

  useEffect(() => {
    if (hash && user.ready) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, user.ready])

  const submit = async (f) => {
    setError(null)
    setSaving(true)
    try {
      await studentProfileService.update({
        name: f.name.trim(),
        email: f.email?.trim() || null,
        phone: f.phone?.trim() || null,
        date_of_birth: f.dateOfBirth || null
      })
      await reload({ silent: true })
      message.success('Data diri tersimpan.')
    } catch (e) {
      setError(
        showErrors(form, e, {
          name: 'name',
          email: 'email',
          phone: 'phone',
          date_of_birth: 'dateOfBirth'
        })
      )
    } finally {
      setSaving(false)
    }
  }

  const saveParent = async (phone) => {
    setParentError(null)
    setParentSaving(true)
    try {
      await studentProfileService.updateParentContact({ parent_phone: phone || null })
      await reload({ silent: true })
      parentForm.resetFields()
      message.success(
        phone ? 'Nomor orang tua / wali tersimpan.' : 'Nomor orang tua / wali dihapus.'
      )
    } catch (e) {
      setParentError(showErrors(parentForm, e, { parent_phone: 'parentPhone' }))
    } finally {
      setParentSaving(false)
    }
  }

  const pickPhoto = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setPhotoError(null)
    if (!PHOTO_TYPES.includes(file.type)) return setPhotoError('Foto harus PNG, JPG, atau WebP.')
    if (file.size > PHOTO_MAX) return setPhotoError('Ukuran foto maksimal 2 MB.')
    setPreview({ file, url: URL.createObjectURL(file) })
  }

  const cancelPreview = () => {
    if (!photoBusy) setPreview(null)
  }

  const savePhoto = async () => {
    if (!preview) return
    setPhotoBusy(true)
    try {
      await studentProfileService.uploadPhoto(preview.file)
      await reload({ silent: true })
      setPreview(null)
      message.success('Foto profil diganti.')
    } catch (err) {
      setPreview(null)
      setPhotoError(errorText(err))
    } finally {
      setPhotoBusy(false)
    }
  }

  const removePhoto = async () => {
    setPhotoError(null)
    setPhotoBusy(true)
    try {
      await studentProfileService.removePhoto()
      await reload({ silent: true })
      message.success('Foto profil dihapus.')
    } catch (err) {
      setPhotoError(errorText(err))
    } finally {
      setPhotoBusy(false)
    }
  }

  const profileSubmit = useFormSubmit(form, submit)
  const parentSubmit = useFormSubmit(parentForm, (f) => saveParent(f.parentPhone?.trim()))

  return (
    <StudentPage title="Data diri" back="/student/profile" aside={<TutorCard />}>
      <Wrapper className="page-content">
        <Heading title="Data diri" className="details-heading" />
        {!user.ready ? (
          <div className="state">
            {loadError && !loading ? (
              <>
                <ErrorNote>Gagal memuat data diri: {errorText(loadError)}</ErrorNote>
                <Button size="sm" onClick={() => reload()}>
                  Coba lagi
                </Button>
              </>
            ) : (
              <PageLoader label="Memuat data diri…" />
            )}
          </div>
        ) : (
          <div style={{ maxWidth: 560 }}>
            <div className="avatar-row">
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                disabled={photoBusy}
                aria-label="Ganti foto profil"
                className="avatar-button"
              >
                <Avatar n={user.avatar} src={user.photo} className="avatar" />
                <span className="avatar-badge">
                  <Icon name="pencil" className="avatar-badge-icon" />
                </span>
              </button>
              <div className="avatar-actions">
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  disabled={photoBusy}
                  className="avatar-link"
                >
                  {photoBusy ? 'Memproses…' : user.photo ? 'Ganti foto' : 'Unggah foto'}
                </button>
                <span className="avatar-hint">PNG, JPG, atau WebP, maksimal 2 MB.</span>
                {user.photo && (
                  <button
                    type="button"
                    onClick={removePhoto}
                    disabled={photoBusy}
                    className="avatar-remove"
                  >
                    Hapus foto
                  </button>
                )}
              </div>
              <input
                ref={fileInput}
                type="file"
                accept={PHOTO_TYPES.join(',')}
                onChange={pickPhoto}
                hidden
              />
            </div>
            {photoError && <ErrorNote>{photoError}</ErrorNote>}
            <Dialog
              open={!!preview}
              onClose={cancelPreview}
              title="Pratinjau foto profil"
              size="sm"
              footer={
                <>
                  <Button variant="outline" onClick={cancelPreview} disabled={photoBusy}>
                    Batal
                  </Button>
                  <Button onClick={savePhoto} disabled={photoBusy}>
                    {photoBusy ? 'Menyimpan…' : 'Simpan foto'}
                  </Button>
                </>
              }
            >
              {preview && (
                <>
                  <img src={preview.url} alt="Pratinjau foto profil" className="photo-preview" />
                  <p className="photo-preview-note">
                    Begini tampilan fotomu. Pilih Simpan foto untuk menggantinya.
                  </p>
                </>
              )}
            </Dialog>

            <FForm
              form={form}
              {...profileSubmit.formProps}
              initialValues={{
                name: user.name,
                email: user.email,
                phone: user.phone,
                dateOfBirth: user.dateOfBirth
              }}
              style={{ marginTop: 16 }}
            >
              <FInput
                name="name"
                label="Nama lengkap"
                rules={[{ required: true, whitespace: true, message: 'Wajib diisi' }]}
                maxLength={150}
              />
              <FInput
                name="email"
                label="Email"
                type="email"
                rules={[{ type: 'email', message: 'Email belum valid' }]}
                maxLength={255}
              />
              <FInput
                name="phone"
                label="No. WhatsApp"
                inputMode="tel"
                placeholder="0812xxxxxxx"
                maxLength={20}
              />
              <FDate name="dateOfBirth" label="Tanggal lahir" max={today()} />
              {error && <ErrorNote>{error}</ErrorNote>}
              <Button onClick={profileSubmit.run} size="lg" disabled={saving} className="submit">
                {saving ? 'Menyimpan…' : 'Simpan'}
              </Button>
            </FForm>

            <FForm
              layout="vertical"
              className="locked"
              initialValues={{
                username: user.username,
                jenjang: user.jenjang,
                grade: user.grade ? `Kelas ${user.grade}` : '',
                school: user.school,
                target: user.target
              }}
            >
              <p className="parent-title">Data akademik</p>
              <p className="parent-sub">
                Hanya bisa diubah admin. Hubungi tutor bila ada yang keliru.
              </p>
              <div className="parent-fields">
                <FInput name="username" label="Username" disabled />
                <div className="pair">
                  <FInput name="jenjang" label="Jenjang" disabled />
                  <FInput name="grade" label="Kelas" disabled />
                </div>
                <FInput name="school" label="Asal sekolah" disabled />
                <FInput name="target" label="Target sekolah" disabled />
              </div>
            </FForm>

            <div id="ortu" className="parent">
              <p className="parent-title">Kontak orang tua / wali</p>
              <p className="parent-sub">Untuk laporan belajar bulanan.</p>
              <FForm
                form={parentForm}
                {...parentSubmit.formProps}
                initialValues={{ parentPhone: '' }}
              >
                <FInput
                  name="parentPhone"
                  label="No. WhatsApp"
                  inputMode="tel"
                  maxLength={20}
                  placeholder={user.parentPhoneMasked || '0812xxxxxxx'}
                  extra={
                    user.parentPhoneMasked
                      ? `Tersimpan: ${user.parentPhoneMasked}. Isi nomor baru untuk menggantinya.`
                      : 'Belum ada nomor tersimpan.'
                  }
                  rules={[{ required: true, message: 'Isi nomor yang mau disimpan' }]}
                />
                {parentError && <ErrorNote>{parentError}</ErrorNote>}
                <div className="parent-actions">
                  <Button onClick={parentSubmit.run} disabled={parentSaving}>
                    {parentSaving ? 'Menyimpan…' : 'Simpan nomor'}
                  </Button>
                  {user.parentPhoneMasked && (
                    <button
                      type="button"
                      onClick={() => saveParent('')}
                      disabled={parentSaving}
                      className="parent-clear"
                    >
                      Hapus nomor
                    </button>
                  )}
                </div>
              </FForm>
            </div>
          </div>
        )}
      </Wrapper>
    </StudentPage>
  )
}
