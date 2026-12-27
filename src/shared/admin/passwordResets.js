// Jumlah permintaan lupa kata sandi yang menunggu (badge di menu admin).
import { useEffect } from 'react'

import useFetch from '@/hooks/useFetch'
import { passwordResetService } from '@/services'

const CHANGED = 'password-reset-changed'

/** Panggil setelah permintaan diproses supaya badge menu ikut diperbarui. */
export const notifyResetChanged = () => window.dispatchEvent(new Event(CHANGED))

export function usePendingResets(path) {
  // Dimuat ulang tiap pindah halaman, supaya permintaan baru ikut terlihat
  const { data, refetch } = useFetch(() => passwordResetService.counts().catch(() => null), [path])
  useEffect(() => {
    window.addEventListener(CHANGED, refetch)
    return () => window.removeEventListener(CHANGED, refetch)
  }, [refetch])
  return data?.pending ?? 0
}
