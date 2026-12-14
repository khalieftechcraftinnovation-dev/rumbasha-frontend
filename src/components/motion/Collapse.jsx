import { useEffect, useRef, useState } from 'react'

import { useIsoLayoutEffect, useReducedMotion } from './hooks'

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Buka/tutup dengan animasi tinggi auto + opacity (pengganti height:"auto" framer-motion). */
export default function Collapse({ open, duration = 0.35, children }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [render, setRender] = useState(open)
  const first = useRef(true)

  useEffect(() => {
    if (open) setRender(true)
  }, [open])

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (first.current) {
      first.current = false
      el.style.height = open ? 'auto' : '0px'
      el.style.opacity = open ? '1' : '0'
      return undefined
    }
    if (reduced) {
      el.style.height = open ? 'auto' : '0px'
      el.style.opacity = open ? '1' : '0'
      if (!open) setRender(false)
      return undefined
    }
    const full = el.scrollHeight
    el.style.transition = 'none'
    el.style.height = open ? '0px' : `${full}px`
    el.style.opacity = open ? '0' : '1'
    void el.offsetHeight // paksa reflow
    el.style.transition = `height ${duration}s ${EASE}, opacity ${duration}s ${EASE}`
    el.style.height = open ? `${full}px` : '0px'
    el.style.opacity = open ? '1' : '0'
    const id = setTimeout(
      () => {
        if (open) el.style.height = 'auto'
        else setRender(false)
      },
      duration * 1000 + 20
    )
    return () => clearTimeout(id)
  }, [open, render])

  if (!render && !open) return null
  return (
    <div ref={ref} style={{ overflow: 'hidden' }}>
      {children}
    </div>
  )
}
