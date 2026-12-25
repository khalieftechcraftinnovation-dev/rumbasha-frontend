// Percobaan quiz yang sedang dikerjakan disimpan di browser (store `sAttempts`), bukan di server.
// Browser bisa dipakai bergantian beberapa akun, jadi tiap percobaan dicap pemiliknya dan hanya
// terlihat oleh akun itu.
import { useMemo } from 'react'

import { useAuth } from '@/context/AuthContext'
import { useDb } from '@/shared/store'
import { storage } from '@/utils/storage'

/** Id akun yang sedang login (untuk dicap ke percobaan baru). */
export const currentUserId = () => storage.getUser()?.id ?? null

/** Percobaan milik akun yang sedang login: { [id]: percobaan }. */
export function useOwnAttempts() {
  const { user } = useAuth()
  const all = useDb('sAttempts')
  return useMemo(
    () =>
      Object.fromEntries(
        Object.entries(all).filter(([, a]) => user?.id != null && a.userId === user.id)
      ),
    [all, user?.id]
  )
}
