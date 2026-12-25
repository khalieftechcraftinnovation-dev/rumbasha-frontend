import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import {
  FForm,
  FieldGrid,
  FInput,
  FInputNumber,
  FSelect,
  FTextArea,
  fullWidth,
  toOptions,
  useForm,
  useFormSubmit
} from '@/components/form'
import DataCard from '@/shared/admin/components/DataCard'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import * as db from '@/shared/store'
import { Button } from '@/shared/ui'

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

export const RUMATH_KINDS = ['Penjumlahan', 'Pengurangan', 'Perkalian', 'Pembagian', 'Soal cerita']

const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function VideoEditor({ record }) {
  const navigate = useNavigate()
  const d = record?.detail
  const [form] = useForm()
  const [error, setError] = useState(null)
  const save = (publish) => {
    const f = form.getFieldsValue(true)
    const time = String(f.duration).match(/^(\d{1,3}):([0-5]\d)$/)
    if (!f.title?.trim()) return setError('Judul video wajib diisi.')
    if (!time) return setError('Durasi memakai format menit:detik, mis. 8:24.')
    const detail = {
      ...(d ?? { subject: 'Matematika', views: 0 }),
      title: f.title.trim(),
      bidang: f.jenis,
      jenjang: f.jenjang,
      durationSec: +time[1] * 60 + +time[2],
      position: Number(f.position) || 1,
      url: f.url,
      description: f.description,
      status: publish ? 'publish' : 'draft'
    }
    const row = {
      title: detail.title,
      kind: detail.bidang,
      jenjang: detail.jenjang,
      order: `Video ${detail.position}`,
      duration: mmss(detail.durationSec),
      views: detail.views,
      status: publish ? 'Publish' : 'Draft',
      detail
    }
    if (record) db.update('videos', record.id, row)
    else {
      const created = db.insert('videos', row)
      db.update('videos', created.id, { detail: { ...detail, id: created.id } })
    }
    navigate('/admin/rumath')
    return null
  }
  const { run, formProps } = useFormSubmit(form, () => save(true))
  return (
    <FForm
      form={form}
      {...formProps}
      initialValues={{
        title: d?.title ?? '',
        jenis: d?.bidang ?? 'Penjumlahan',
        jenjang: d?.jenjang ?? 'SMP',
        duration: d ? mmss(d.durationSec) : '5:00',
        position: d?.position ?? 1,
        url: d?.url ?? '',
        description: d?.description ?? ''
      }}
    >
      <Wrapper className="page-content">
        <div className="form-actions">
          <Button variant="ghost" to="/admin/rumath">
            Batal
          </Button>
          <Button variant="secondary" onClick={() => save(false)}>
            Simpan draf
          </Button>
          <Button onClick={run}>Publish</Button>
        </div>
        {error && <ErrorNote>{error}</ErrorNote>}
        <DataCard className="form-card">
          <FieldGrid>
            <FInput
              name="title"
              label="Judul video"
              style={fullWidth}
              placeholder="Penjumlahan bersusun"
            />
            <FSelect
              name="jenis"
              label="Jenis"
              allowClear={false}
              showSearch={false}
              options={toOptions(RUMATH_KINDS)}
            />
            <FSelect
              name="jenjang"
              label="Jenjang"
              allowClear={false}
              showSearch={false}
              options={toOptions(['SD', 'SMP'])}
            />
            <FInput name="duration" label="Durasi (mm:dd)" placeholder="8:24" />
            <FInputNumber
              name="position"
              label="Urutan"
              min={1}
              extra="Video ke-berapa di jenis ini."
            />
            <FInput
              name="url"
              label="Link video"
              style={fullWidth}
              type="url"
              extra="YouTube/Drive. Kosongkan untuk video contoh preview."
              placeholder="https://youtu.be/…"
            />
            <FTextArea name="description" label="Deskripsi" style={fullWidth} />
          </FieldGrid>
        </DataCard>
      </Wrapper>
    </FForm>
  )
}
