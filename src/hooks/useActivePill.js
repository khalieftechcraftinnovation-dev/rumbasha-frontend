import { useLayoutEffect, useState } from 'react'

/**
 * Posisi & lebar tombol tab aktif (pengganti layoutId framer-motion untuk "pill" tab yang bergeser).
 * Tombol tab harus memiliki atribut data-tab={key}.
 */
export default function useActivePill(listRef, activeKey) {
  const [pill, setPill] = useState(null)
  useLayoutEffect(() => {
    const measure = () => {
      const btn = listRef.current?.querySelector(`[data-tab="${activeKey}"]`)
      if (btn)
        setPill({ x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready?.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [listRef, activeKey])
  return pill
}
