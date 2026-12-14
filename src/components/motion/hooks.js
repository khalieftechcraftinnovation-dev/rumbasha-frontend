import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return undefined
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** IntersectionObserver sekali-jalan, setara viewport={{ once: true, margin }} framer-motion. */
export function useInViewOnce(ref, { margin = '0px', enabled = true } = {}) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!enabled || inView) return undefined
    const el = ref.current
    if (!el) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: margin, threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin, enabled, inView])
  return inView
}

/** Posisi scroll window (dibatasi rAF). */
export function useScrollY(callback) {
  const cb = useRef(callback)
  cb.current = callback
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      cb.current(window.scrollY)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
}

const EDGE = { start: 0, center: 0.5, end: 1 }
const parseOffset = (s) => s.split(' ').map((p) => EDGE[p] ?? parseFloat(p))

/**
 * Pengganti useScroll({ target, offset }) + useTransform dari framer-motion.
 * Menggeser elemen (ref yang dikembalikan) lewat properti CSS `translate`
 * sehingga tidak bentrok dengan animasi `transform`.
 */
export function useParallax(
  targetRef,
  { offset = ['start end', 'end start'], from = 0, to = 0, axis = 'y', unit = 'px' } = {}
) {
  const moveRef = useRef(null)
  const reduced = useReducedMotion()
  const offsetKey = offset.join('|')
  useEffect(() => {
    const target = targetRef.current
    if (!target || reduced) return undefined
    const [[a0, b0], [a1, b1]] = offsetKey.split('|').map(parseOffset)
    let raf = 0
    const update = () => {
      raf = 0
      const el = moveRef.current
      if (!el) return
      const rect = target.getBoundingClientRect()
      const vh = window.innerHeight
      const h = rect.height
      const d0 = -(rect.top + a0 * h - b0 * vh)
      const total = a1 * h - b1 * vh - (a0 * h - b0 * vh)
      const p = Math.min(1, Math.max(0, total ? d0 / total : 0))
      const v = from + (to - from) * p
      el.style.translate = axis === 'y' ? `0 ${v}${unit}` : `${v}${unit} 0`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [targetRef, reduced, from, to, axis, unit, offsetKey])
  return moveRef
}
