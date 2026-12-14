import { useEffect, useRef, useState } from 'react'

import { useInViewOnce, useReducedMotion } from './hooks'

const fmt = new Intl.NumberFormat('id-ID')

/** Angka berjalan 0 -> value saat terlihat (easeOut), sama seperti CountUp asli. */
export default function CountUp({ value, suffix = '', format = 'plain', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInViewOnce(ref, { margin: '0px 0px -10% 0px' })
  const reduced = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduced) {
      setN(value)
      return undefined
    }
    let raf = 0
    const start = performance.now()
    // easeOut framer-motion = cubic-bezier(0, 0, 0.58, 1) ~ 1 - (1 - t)^2
    const tick = (now) => {
      const t = Math.min(1, (now - start) / (duration * 1000))
      const eased = 1 - (1 - t) * (1 - t)
      setN(Math.round(value * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, value, duration])

  const text = format === 'thousands' ? fmt.format(n) : String(n)
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {text}
      {suffix}
    </span>
  )
}
