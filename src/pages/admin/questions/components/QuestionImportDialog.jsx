// Import soal: pilih tipe, unduh template, unggah .xlsx lalu dicek backend. Preview dan koreksi data
// ada di halaman tersendiri (ImportPreviewPage) supaya form tidak sempit.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { questionService } from '@/services'
import DataModal from '@/shared/admin/components/DataModal'
import DataSegment from '@/shared/admin/components/DataSegment'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import FileDrop from '@/shared/admin/components/FileDrop'
import { Button, Icon } from '@/shared/ui'

import { TYPE_LABEL } from '../importQuestions'

const Body = styled.div`
  .import-types {
    margin-bottom: 16px;
  }
  .import-status {
    margin-top: 12px;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .import-errors {
    margin-top: 12px;
    max-height: 240px;
    overflow-y: auto;
  }
`

const lineOf = (e) =>
  e.row ? `Baris ${e.row}${e.column ? `, ${e.column}` : ''}: ${e.message}` : e.message

export default function QuestionImportDialog({ open, onClose }) {
  const navigate = useNavigate()
  const [type, setType] = useState('single_choice')
  const [result, setResult] = useState(null) // { type, questions } yang lolos cek
  const [errors, setErrors] = useState([])
  const [busy, setBusy] = useState(false)

  const reset = () => {
    setResult(null)
    setErrors([])
  }
  const close = () => {
    reset()
    onClose()
  }

  const check = async (file) => {
    reset()
    setBusy(true)
    try {
      const data = await questionService.checkImport(file)
      const questions = Array.isArray(data) ? data : data?.questions
      if (!questions?.length) setErrors(['File tidak berisi data soal.'])
      else setResult({ type: data?.type ?? type, questions })
    } catch (e) {
      setErrors(e.errors?.length ? e.errors.map(lineOf) : [e.message])
    } finally {
      setBusy(false)
    }
  }

  const reject = (text) => {
    reset()
    setErrors([text])
  }

  return (
    <DataModal
      open={open}
      onClose={close}
      title="Import soal"
      description="Pilih tipe soal, unduh template, isi, lalu unggah kembali sebagai file .xlsx."
    >
      <Body>
        <DataSegment
          className="import-types"
          value={type}
          onChange={(key) => {
            setType(key)
            reset()
          }}
          items={Object.entries(TYPE_LABEL).map(([key, label]) => ({ key, label }))}
        />
        <Button variant="outline" href={`/templates/template_${type}.xlsx`}>
          <Icon name="file-down" /> Unduh template {TYPE_LABEL[type]}
        </Button>
        <FileDrop
          extension=".xlsx"
          title="Unggah Excel"
          disabled={busy}
          onFile={check}
          onReject={reject}
        />
        {busy && <p className="import-status">Memproses…</p>}
        {result && (
          <>
            <p className="import-status">
              {result.questions.length} soal {TYPE_LABEL[result.type] ?? ''} lolos pemeriksaan file.
            </p>
            <Button onClick={() => navigate('/admin/questions/import', { state: result })}>
              Preview {result.questions.length} soal
            </Button>
          </>
        )}
        {errors.length > 0 && (
          <div className="import-errors">
            {errors.map((text, i) => (
              <ErrorNote key={i}>{text}</ErrorNote>
            ))}
          </div>
        )}
      </Body>
    </DataModal>
  )
}
