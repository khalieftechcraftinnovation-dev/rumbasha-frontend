// Layar pengerjaan quiz. Di situs asli layar ini baru terbuka setelah quiz dimulai (mengubah data),
// jadi tampilannya disusun mengikuti pola layar soal Quiz Trial dan komponen RUMATH aslinya.
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import NotFoundPage from '@/pages/landing/not-found'
import { useDb } from '@/shared/store'

import Session from './components/Session'

export default function Play() {
  const { id } = useParams()
  const attempt = useDb('sAttempts')[id]
  // Setelah dikumpulkan, percobaan dihapus tepat sebelum pindah ke halaman hasil.
  const [existed] = useState(Boolean(attempt))
  if (!attempt) return existed ? null : <NotFoundPage overlay />
  return <Session attempt={attempt} />
}
