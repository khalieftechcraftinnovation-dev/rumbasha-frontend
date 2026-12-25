import { App } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import { FForm, FInput, FSelect, useForm, useFormSubmit, useWatch } from '@/components/form'
import { imageService } from '@/services'
import DataModal from '@/shared/admin/components/DataModal'
import DropArea from '@/shared/admin/components/DropArea'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import PlacementFields, { clearPlacementBelow } from '@/shared/admin/components/PlacementFields'
import { PLACEMENT } from '@/shared/admin/usePlacementOptions'
import { Button, Icon } from '@/shared/ui'

import {
  CATEGORY_LABEL,
  DISABLED_CATEGORIES,
  formatSize,
  IMAGE_TYPES,
  MAX_FILES,
  MAX_MB
} from '../utils'

const Body = styled.div`
  .picked {
    margin: 12px 0 16px;
    padding: 0;
    list-style: none;
  }
  .picked-row {
    gap: 8px;
    padding-block: 6px;
    display: flex;
    align-items: center;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.ink};
  }
  .picked-thumb {
    border-radius: 8px;
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    background-color: ${({ theme }) => theme.colors.surface};
    object-fit: contain;
  }
  .picked-name {
    min-width: 0;
    flex: 1 1 0%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .picked-size {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .section-title {
    margin: 16px 0 8px;
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .footer {
    gap: 8px;
    margin-top: 8px;
    display: flex;
    justify-content: flex-end;
  }
`

const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABEL).map(([value, label]) => ({
  value,
  label,
  disabled: DISABLED_CATEGORIES.includes(value)
}))
/** Pratinjau file yang baru dipilih (belum diunggah); URL sementara dilepas saat file dibuang. */
function Thumb({ file }) {
  const [src, setSrc] = useState()
  useEffect(() => {
    const url = URL.createObjectURL(file)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [file])
  return src ? <img src={src} alt="" className="picked-thumb" /> : <span className="picked-thumb" />
}

const sameFile = (a, b) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified

function Form({ onClose, onUploaded }) {
  const { message } = App.useApp()
  const [form] = useForm()
  const category = useWatch('category', form) ?? 'question'
  const [files, setFiles] = useState([])
  const [errors, setErrors] = useState([])
  const [saving, setSaving] = useState(false)

  const add = (list) => {
    const problems = []
    const next = [...files]
    list.forEach((f) => {
      if (next.some((x) => sameFile(x, f))) return
      if (!IMAGE_TYPES.includes(f.type)) problems.push(`${f.name}: harus PNG, JPG, GIF, atau WebP.`)
      else if (f.size > MAX_MB * 1024 * 1024)
        problems.push(`${f.name}: ukuran maksimal ${MAX_MB} MB.`)
      else if (next.length >= MAX_FILES) problems.push(`${f.name}: maksimal ${MAX_FILES} file.`)
      else next.push(f)
    })
    setFiles(next)
    setErrors(problems)
  }

  // Error backend: files[i] menunjuk file ke-i, sisanya ke field form
  const showErrors = ({ errors: list = [], message: fallback }) => {
    const fields = []
    const rest = []
    list.forEach((e) => {
      const field = String(e.field ?? '')
      const index = /^files\[(\d+)\]$/.exec(field)?.[1]
      if (index !== undefined) rest.push(`${files[Number(index)]?.name ?? 'File'}: ${e.message}`)
      else if (field === 'name' || field === 'category')
        fields.push({ name: field, errors: [e.message] })
      else if (PLACEMENT.includes(field))
        fields.push({ name: ['placement', field], errors: [e.message] })
      else rest.push(e.message)
    })
    form.setFields(fields)
    setErrors(rest.length || fields.length ? rest : [fallback])
  }

  const submit = async (v) => {
    if (!files.length) return setErrors(['Pilih minimal satu gambar.'])
    setErrors([])
    setSaving(true)
    // Hirarki hanya berlaku untuk gambar soal
    const p = v.category === 'question' ? (v.placement ?? {}) : {}
    try {
      await imageService.upload({
        files,
        category: v.category,
        name: v.name.trim(),
        subject_id: p.subject_id,
        subject_field_id: p.subject_field_id,
        chapter_id: p.chapter_id,
        subchapter_id: p.subchapter_id,
        topic_id: p.topic_id
      })
      message.success(`${files.length} gambar diunggah.`)
      onUploaded()
      onClose()
    } catch (e) {
      showErrors(e)
      setSaving(false)
    }
    return null
  }

  const { run, formProps } = useFormSubmit(form, submit)
  return (
    <Body>
      <FForm
        form={form}
        {...formProps}
        onValuesChange={(changed) => clearPlacementBelow(form, changed)}
        initialValues={{ category: 'question', name: '', placement: {} }}
      >
        <FSelect
          name="category"
          label="Kategori"
          allowClear={false}
          showSearch={false}
          options={CATEGORY_OPTIONS}
        />
        <FInput
          name="name"
          label="Nama"
          maxLength={200}
          rules={[{ required: true, whitespace: true, message: 'Nama gambar wajib diisi' }]}
          extra="Kalau banyak gambar, nama diberi nomor urut (mis. Segitiga 1, Segitiga 2)."
        />
        {category === 'question' && (
          <>
            <p className="section-title">Hirarki (opsional)</p>
            <PlacementFields form={form} required={0} imageLevels />
          </>
        )}
        <DropArea
          accept={IMAGE_TYPES.join(',')}
          multiple
          tone="primary"
          icon="image-plus"
          title="Pilih gambar"
          note={`PNG, JPG, GIF, atau WebP. Maksimal ${MAX_MB} MB per file, ${MAX_FILES} file sekali upload.`}
          disabled={saving}
          onFiles={add}
        />
        {files.length > 0 && (
          <ul className="picked">
            {files.map((f) => (
              <li key={`${f.name}-${f.size}`} className="picked-row">
                <Thumb file={f} />
                <span className="picked-name">{f.name}</span>
                <span className="picked-size">{formatSize(f.size)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Buang ${f.name}`}
                  disabled={saving}
                  onClick={() => setFiles(files.filter((x) => x !== f))}
                >
                  <Icon name="x" />
                </Button>
              </li>
            ))}
          </ul>
        )}
        {errors.map((text) => (
          <ErrorNote key={text}>{text}</ErrorNote>
        ))}
        <div className="footer">
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={run} disabled={saving || !files.length}>
            {saving ? 'Mengunggah…' : `Upload ${files.length || ''} gambar`.trim()}
          </Button>
        </div>
      </FForm>
    </Body>
  )
}

export default function UploadDialog({ open, onClose, onUploaded }) {
  return (
    <DataModal
      open={open}
      onClose={onClose}
      title="Upload gambar"
      description="Semua gambar dalam satu upload memakai kategori dan hirarki yang sama."
    >
      {open && <Form onClose={onClose} onUploaded={onUploaded} />}
    </DataModal>
  )
}
