// Layar pengerjaan quiz. Di situs asli layar ini baru terbuka setelah quiz dimulai (mengubah data),
// jadi tampilannya disusun mengikuti pola layar soal Quiz Trial dan komponen RUMATH aslinya.
import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { errorText } from '@/shared/admin/apiHelpers'
import { useOwnAttempts } from '@/shared/student/attempts'
import { isRemoteId, restoreDailyQuiz } from '@/shared/student/dailyQuiz'
import { isExamId, restoreExam } from '@/shared/student/examQuiz'
import { StudentPage } from '@/shared/student/ui'

import Session from './components/Session'

export default function Play() {
  const { id } = useParams()
  const attempt = useOwnAttempts()[id]
  // Setelah dikumpulkan, percobaan dihapus tepat sebelum pindah ke halaman hasil.
  const [existed] = useState(Boolean(attempt))
  // Daily Quiz backend yang datanya hilang dari browser (data situs dibersihkan, perangkat lain):
  // buka ulang dari server. Tidak memotong jatah atau coin lagi.
  const restoring = !attempt && !existed && isRemoteId(id)
  const exam = isExamId(id)
  const back = exam ? '/student/exams' : '/student/daily-quiz'
  const title = exam ? 'Uji Kom & Tryout' : 'Daily Quiz'
  const restore = useFetch(
    () => (restoring ? (exam ? restoreExam(id) : restoreDailyQuiz(id)) : Promise.resolve(null)),
    [id, restoring]
  )

  if (attempt) return <Session attempt={attempt} />
  if (existed) return null
  if (!restoring) return <NotFoundPage overlay />
  if (restore.loading)
    return (
      <StudentPage title={title} back={back}>
        <PageLoader label="Membuka quiz…" />
      </StudentPage>
    )
  if (restore.data?.submitted) return <Navigate to={`/student/results/${id}`} replace />
  if (restore.error)
    return restore.error.status === 404 ? (
      <NotFoundPage overlay />
    ) : (
      <StudentPage title={title} back={back}>
        <p role="alert">{errorText(restore.error)}</p>
        <button type="button" onClick={restore.refetch}>
          Coba lagi
        </button>
      </StudentPage>
    )
  return null
}
