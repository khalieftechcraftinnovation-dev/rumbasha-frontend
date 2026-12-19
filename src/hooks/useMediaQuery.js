import { useSyncExternalStore } from 'react'

/** Apakah media query cocok saat ini; ikut berubah saat ukuran layar berubah. */
export default function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}
