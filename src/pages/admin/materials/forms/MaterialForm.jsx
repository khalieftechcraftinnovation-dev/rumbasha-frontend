import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { FForm, FInput, FInputNumber, FTextArea, useForm } from '@/components/form'
import Block from '@/shared/admin/components/Block'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import HierarchyFields from '@/shared/admin/components/HierarchyFields'
import * as db from '@/shared/store'
import { Button, cx, Icon } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

const Wrapper = styled.div`
  .form-actions {
    gap: 8px;
    margin-bottom: 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
  }
  .optional {
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .dropzone {
    border-radius: 16px;
    padding-inline: 24px;
    padding-block: 40px;
    display: flex;
    border-width: 2px;
    border-style: dashed;
    cursor: pointer;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    ${transition};
  }
  .dropzone.is-over {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .dropzone.is-idle {
    border-color: #c9cbe0;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .drop-icon {
    width: 24px;
    height: 24px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .drop-title {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .drop-note {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .drop-input {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border-width: 0;
  }
`

const today = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })

export default function MaterialEditor({ record }) {
  const navigate = useNavigate()
  const d = record?.detail
  const [meta, setMeta] = useState(
    d
      ? { ...d, jenjang: d.jenjang, grade: d.grade }
      : { jenjang: 'SMP', grade: 7, subject: 'Matematika', bidang: 'Bilangan', bab: 'Pecahan' }
  )
  const [form] = useForm()
  const [file, setFile] = useState(null)
  const [over, setOver] = useState(false)
  const [error, setError] = useState(null)

  const pickFile = (f) => {
    if (!f) return
    if (f.type !== 'application/pdf') return setError('File harus berformat PDF.')
    if (f.size > 20 * 1024 * 1024) return setError('Ukuran file maksimal 20 MB.')
    setError(null)
    return setFile(f)
  }

  const save = (publish) => {
    const f = form.getFieldsValue(true)
    if (!f.title?.trim()) return setError('Judul PDF wajib diisi.')
    const status = publish ? 'publish' : 'draft'
    const detail = {
      ...(d ?? { author: 'Rina Sari', videoCount: 0 }),
      ...meta,
      ...f,
      pages: Number(f.pages) || 1,
      status,
      fileName: file?.name ?? d?.fileName
    }
    const row = {
      title: f.title.trim(),
      jenjang: meta.jenjang,
      kelas: String(meta.grade),
      mapel: meta.subject,
      bidang: meta.bidang,
      bab: meta.bab,
      pages: detail.pages,
      updated: today(),
      status: publish ? 'Publish' : 'Draft',
      detail
    }
    if (record) db.update('materials', record.id, row)
    else {
      const created = db.insert('materials', row)
      db.update('materials', created.id, { detail: { ...detail, id: created.id } })
    }
    navigate('/admin/materials')
    return null
  }

  return (
    <FForm
      form={form}
      onFinish={() => save(true)}
      initialValues={{
        title: d?.title ?? '',
        summary: d?.summary ?? '',
        pages: d?.pages ?? 12
      }}
    >
      <Wrapper className="page-content">
        <div className="form-actions">
          <Button variant="ghost" to="/admin/materials">
            Batal
          </Button>
          <Button variant="secondary" onClick={() => save(false)}>
            Simpan sebagai draf
          </Button>
          <Button type="submit">{d?.status === 'publish' ? 'Simpan' : 'Publish'}</Button>
        </div>
        {error && <ErrorNote>{error}</ErrorNote>}
        <Block title="Letak materi" hint="Menentukan posisi PDF di filter level siswa.">
          <HierarchyFields value={meta} onChange={setMeta} />
        </Block>
        <Block title="Info PDF" hint="Judul dan deskripsi singkat.">
          <FInput
            name="title"
            label="Judul PDF"
            extra="Dipakai juga untuk pencarian siswa."
            placeholder="Contoh: Penjumlahan Pecahan"
          />
          <FTextArea
            name="summary"
            label={
              <span>
                Deskripsi <span className="optional">(opsional)</span>
              </span>
            }
            placeholder="Tampil di bawah judul pada halaman Modul."
          />
          <FInputNumber
            name="pages"
            label="Jumlah halaman"
            min={1}
            extra="Terisi otomatis dari file PDF bila diupload."
            style={{ width: 160 }}
          />
        </Block>
        <Block title="File" hint="Format PDF, maksimal 20 MB.">
          <label
            onDragOver={(e) => {
              e.preventDefault()
              setOver(true)
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setOver(false)
              pickFile(e.dataTransfer.files[0])
            }}
            className={cx('dropzone', over ? 'is-over' : 'is-idle')}
          >
            <Icon name="file-up" className="drop-icon" />
            <p className="drop-title">
              {file ? file.name : 'Tarik file PDF ke sini atau klik untuk pilih'}
            </p>
            <p className="drop-note">
              {file
                ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
                : record
                  ? 'Kosongkan kalau tidak mengganti file.'
                  : 'Preview: isi halaman dibuat otomatis kalau file tidak diupload.'}
            </p>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => pickFile(e.target.files?.[0])}
              className="drop-input"
            />
          </label>
        </Block>
      </Wrapper>
    </FForm>
  )
}
