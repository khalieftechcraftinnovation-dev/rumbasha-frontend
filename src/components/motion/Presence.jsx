import { isValidElement, useCallback, useRef, useState } from 'react'

import { useIsoLayoutEffect } from './hooks'
import { PresenceContext, SkipInitialContext } from './Motion'

/**
 * Pengganti AnimatePresence (framer-motion).
 * - children: satu elemen ber-key atau null.
 * - mode "wait": elemen lama selesai exit dulu, baru elemen baru masuk.
 * - mode "sync"/"popLayout": lama & baru beranimasi bersamaan.
 * - initial={false}: elemen yang ada saat pertama render tidak menjalankan animasi awal.
 */
export default function Presence({ children, mode = 'sync', initial = true }) {
  const child = isValidElement(children) ? children : null
  const key = child ? (child.key ?? '__presence') : null
  const firstKey = useRef(key)
  const [items, setItems] = useState(() =>
    child ? [{ key, el: child, present: true, skip: !initial }] : []
  )

  useIsoLayoutEffect(() => {
    setItems((cur) => {
      const next = cur.map((it) =>
        it.key === key ? { ...it, el: child, present: true } : { ...it, present: false }
      )
      if (child && !cur.some((it) => it.key === key)) {
        next.push({
          key,
          el: child,
          present: true,
          skip: !initial && key === firstKey.current && cur.length === 0
        })
      }
      return next
    })
  }, [child, key])

  const remove = useCallback((k) => {
    setItems((cur) => cur.filter((it) => it.key !== k || it.present))
  }, [])

  const hasExiting = items.some((it) => !it.present)
  const visible = mode === 'wait' && hasExiting ? items.filter((it) => !it.present) : items

  return visible.map((it) => (
    <PresenceContext.Provider
      key={it.key}
      value={{ isPresent: it.present, onExitComplete: () => remove(it.key) }}
    >
      <SkipInitialContext.Provider value={Boolean(it.skip)}>{it.el}</SkipInitialContext.Provider>
    </PresenceContext.Provider>
  ))
}
