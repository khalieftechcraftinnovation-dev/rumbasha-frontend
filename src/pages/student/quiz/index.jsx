// Layar pengerjaan quiz. Di situs asli layar ini baru terbuka setelah quiz dimulai (mengubah data),
// jadi tampilannya disusun mengikuti pola layar soal Quiz Trial dan komponen RUMATH aslinya.
import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'

import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { errorText } from '@/shared/admin/apiHelpers'
import { useDb } from '@/shared/store'
import { isRemoteId, restoreDailyQuiz } from '@/shared/student/dailyQuiz'
import { StudentPage } from '@/shared/student/ui'

import Session from './components/Session'

export default function Play() {
  const { id } = useParams()
  const attempt = useDb('sAttempts')[id]
  // Setelah dikumpulkan, percobaan dihapus tepat sebelum pindah ke halaman hasil.
  const [existed] = useState(Boolean(attempt))
  // Daily Quiz backend yang datanya hilang dari browser (data situs dibersihkan, perangkat lain):
  // buka ulang dari server. Tidak memotong jatah atau coin lagi.
  const restoring = !attempt && !existed && isRemoteId(id)
  const restore = useFetch(
    () => (restoring ? restoreDailyQuiz(id) : Promise.resolve(null)),
    [id, restoring]
  )

  if (attempt) return <Session attempt={attempt} />
  if (existed) return null
  if (!restoring) return <NotFoundPage overlay />
  if (restore.loading)
    return (
      <StudentPage title="Daily Quiz" back="/student/daily-quiz">
        <p role="status">Membuka quiz…</p>
      </StudentPage>
    )
  if (restore.data?.submitted) return <Navigate to={`/student/results/${id}`} replace />
  if (restore.error)
    return restore.error.status === 404 ? (
      <NotFoundPage overlay />
    ) : (
      <StudentPage title="Daily Quiz" back="/student/daily-quiz">
        <p role="alert">{errorText(restore.error)}</p>
        <button type="button" onClick={restore.refetch}>
          Coba lagi
        </button>
      </StudentPage>
    )
  return null
}
