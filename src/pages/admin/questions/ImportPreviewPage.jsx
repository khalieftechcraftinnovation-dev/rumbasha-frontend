// Preview import soal: form yang sama dengan input manual, satu soal per halaman (lihat ImportPreview).
import { Navigate, useLocation } from 'react-router-dom'

import { useForm } from '@/components/form'
import { questionService } from '@/services'
import ImportPreview from '@/shared/admin/components/ImportPreview'
import { stripMarks } from '@/utils/richText'

import FormWithPreview from './components/FormWithPreview'
import ImportQuestionForm from './forms/ImportQuestionForm'
import { toRow, validateQuestion } from './importQuestions'

// Form dipegang di sini (bukan di ImportQuestionForm) supaya pratinjau bisa membaca nilainya
function PreviewForm({ row, serverErrors, onChange }) {
  const [form] = useForm()
  return (
    <FormWithPreview seed={row} form={form} onReorder={() => onChange?.(form.getFieldsValue(true))}>
      <ImportQuestionForm row={row} form={form} serverErrors={serverErrors} onChange={onChange} />
    </FormWithPreview>
  )
}

export default function ImportPreviewPage() {
  // Hasil cek dibawa dari modal lewat state navigasi; tanpa itu tidak ada yang bisa dipreview
  const { type, questions } = useLocation().state ?? {}
  if (!type || !questions?.length) return <Navigate to="/admin/questions" replace />

  return (
    <ImportPreview
      title="Preview import soal"
      desc="Periksa dan ubah data tiap soal seperti input manual, lalu unggah sekaligus."
      noun="soal"
      collection="questions"
      backTo="/admin/questions"
      initial={questions.map((q) => ({ ...q, type }))}
      problemsOf={validateQuestion}
      rowName={(row) => stripMarks(row.question).replace(/\s+/g, ' ').trim().slice(0, 60)}
      toRow={toRow}
      bare
      renderForm={(props) => <PreviewForm {...props} />}
      save={(rows) => questionService.create({ type, questions: rows })}
    />
  )
}
