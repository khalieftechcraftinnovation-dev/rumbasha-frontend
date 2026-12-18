// Preview import soal: form yang sama dengan input manual, satu soal per halaman (lihat ImportPreview).
import { Navigate, useLocation } from 'react-router-dom'

import { questionService } from '@/services'
import ImportPreview from '@/shared/admin/components/ImportPreview'

import ImportQuestionForm from './forms/ImportQuestionForm'
import { toRow, validateQuestion } from './importQuestions'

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
      rowName={(row) => (row.question ?? '').replace(/\s+/g, ' ').trim().slice(0, 60)}
      toRow={toRow}
      renderForm={({ row, serverErrors, onChange }) => (
        <ImportQuestionForm row={row} serverErrors={serverErrors} onChange={onChange} />
      )}
      save={(rows) => questionService.create({ type, questions: rows })}
    />
  )
}
