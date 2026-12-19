import { useCallback, useState } from 'react'

export const MASCOTS = [
  { id: 'kucing', label: 'Rumbi si kucing oranye' },
  { id: 'lumba', label: 'Lumba-lumba berransel' }
]

// Sama dengan situs asli, supaya pilihan maskot ikut terbawa
const COOKIE = 'rb_mascot'
const DEFAULT = MASCOTS[0].id

const read = () => {
  const found = document.cookie.split('; ').find((c) => c.startsWith(`${COOKIE}=`))
  const id = found?.slice(COOKIE.length + 1)
  return MASCOTS.some((m) => m.id === id) ? id : DEFAULT
}

/** Maskot terpilih, disimpan setahun di cookie `rb_mascot`. */
export default function useMascot() {
  const [mascot, setMascot] = useState(read)
  const choose = useCallback((id) => {
    document.cookie = `${COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`
    setMascot(id)
  }, [])
  return [mascot, choose]
}
