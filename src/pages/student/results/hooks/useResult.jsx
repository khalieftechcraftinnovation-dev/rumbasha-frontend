// Hasil quiz untuk halaman hasil & pembahasan. Id angka = hasil lokal; id UUID = Daily Quiz dari backend.
import { Navigate, useParams } from 'react-router-dom'

import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { useDb } from '@/shared/store'
import { isRemoteId, loadDailyResult } from '@/shared/student/dailyQuiz'
import { StudentPage } from '@/shared/student/ui'

/** Mengembalikan { result, gate }: bila `gate` ada, tampilkan itu (memuat, belum dikumpulkan, tidak ditemukan). */
export default function useResult() {
  const { id } = useParams()
  const local = useDb('sResults').find((r) => String(r.id) === id)
  const remote = !local && isRemoteId(id)
  const { data, loading, error } = useFetch(
    () => (remote ? loadDailyResult(id) : Promise.resolve(null)),
    [id, remote]
  )

  if (local) return { result: local, gate: null }
  if (!remote) return { result: null, gate: <NotFoundPage overlay /> }
  if (loading)
    return {
      result: null,
      gate: (
        <StudentPage title="Hasil Daily Quiz" back="/student/daily-quiz">
          <p role="status">Memuat hasil…</p>
        </StudentPage>
      )
    }
  // 409: quiz belum dikumpulkan, kembali ke layar soal
  if (error?.status === 409)
    return { result: null, gate: <Navigate to={`/student/quiz/${id}`} replace /> }
  if (!data) return { result: null, gate: <NotFoundPage overlay /> }
  return { result: data, gate: null }
}
