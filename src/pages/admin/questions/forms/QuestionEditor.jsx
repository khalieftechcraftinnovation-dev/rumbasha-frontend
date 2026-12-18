// Tambah/edit satu soal. Field-nya sama dengan preview import (ImportQuestionForm), jadi bentuk body
// yang dikirim ke backend selalu sama. Form dipegang di sini dan dibaca saat simpan.
import { App } from 'antd'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { useForm } from '@/components/form'
import { questionService } from '@/services'
import DataCard from '@/shared/admin/components/DataCard'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

import { blankRow, detailToRow, formField, toRow, validateQuestion } from '../importQuestions'
import ImportQuestionForm from './ImportQuestionForm'

const Wrapper = styled.div`
  .form-actions {
    gap: 8px;
    margin-bottom: 16px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .form-card {
    padding: 24px;
  }
`

// Satu "putaran" = satu soal di form. Setelah "Simpan & tambah lagi" form dipasang ulang
// dengan nilai awal baru, supaya tidak ada sisa nilai dari soal sebelumnya.
function Round({ record, seed, onAgain }) {
  const navigate = useNavigate()
  const { message } = App.useApp()
  const [form] = useForm()
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  // Error validasi backend ditempel ke field-nya (mis. questions[0].placement.chapter_id)
  const showErrors = ({ errors = [], message: fallback }) => {
    const fields = []
    const rest = []
    errors.forEach((e) => {
      const name = formField(String(e.field ?? '').replace(/^questions\[\d+\]\./, ''))
      if (name) fields.push({ name, errors: [e.message] })
      else rest.push(e.message)
    })
    form.setFields(fields)
    if (rest.length) setError(rest.join(' '))
    else if (!fields.length) setError(fallback)
  }

  const save = async (again) => {
    setError(null)
    try {
      await form.validateFields()
    } catch {
      setError('Periksa kembali isian yang ditandai.')
      return
    }
    const body = toRow(seed, form.getFieldsValue(true))
    // Opsional dan kosong: tidak perlu dikirim
    if (!body.table) delete body.table
    if (!body.display_order) delete body.display_order
    const problems = validateQuestion(body)
    if (problems.length) {
      setError(problems.join('. '))
      return
    }

    setSaving(true)
    try {
      if (record) await questionService.update(record.id, body)
      else await questionService.create({ type: body.type, questions: [body] })
      message.success(record ? 'Perubahan disimpan.' : 'Soal ditambahkan.')
      if (again) {
        // Penempatan dan pengaturan dipertahankan karena biasanya soal berikutnya sejenis
        onAgain({
          ...blankRow(body.type),
          placement: body.placement,
          difficulty: body.difficulty,
          used_for: body.used_for,
          status: body.status
        })
        window.scrollTo(0, 0)
      } else navigate('/admin/questions')
    } catch (e) {
      showErrors(e)
      window.scrollTo(0, 0)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Wrapper className="page-content">
      <div className="form-actions">
        <Button variant="ghost" to="/admin/questions">
          Batal
        </Button>
        {!record && (
          <Button variant="secondary" disabled={saving} onClick={() => save(true)}>
            Simpan & tambah lagi
          </Button>
        )}
        <Button disabled={saving} onClick={() => save(false)}>
          {saving ? 'Menyimpan…' : 'Simpan soal'}
        </Button>
      </div>
      {error && <ErrorNote>{error}</ErrorNote>}
      <DataCard className="form-card">
        <ImportQuestionForm row={seed} form={form} manual />
      </DataCard>
    </Wrapper>
  )
}

/** record: detail soal dari backend (edit); tanpa record = soal baru bertipe `type`. */
export default function Editor({ record, type }) {
  const initial = useMemo(() => (record ? detailToRow(record) : blankRow(type)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const [round, setRound] = useState({ id: 0, seed: initial })
  return (
    <Round
      key={round.id}
      record={record}
      seed={round.seed}
      onAgain={(seed) => setRound((r) => ({ id: r.id + 1, seed }))}
    />
  )
}
