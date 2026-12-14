import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'

import { useInViewOnce, useReducedMotion } from './hooks'
import { totalTime, transitionFor, valuesToStyle } from './utils'

/** Konteks presence untuk anak langsung <Presence> (isPresent / exit). */
export const PresenceContext = createContext(null)
/** Konteks "lewati animasi awal" (AnimatePresence initial={false}). */
export const SkipInitialContext = createContext(false)

function setRefs(...refs) {
  return (node) => {
    refs.forEach((r) => {
      if (typeof r === 'function') r(node)
      else if (r) r.current = node
    })
  }
}

/**
 * Pengganti ringan motion.<tag> dari framer-motion, berbasis CSS transition.
 * Mendukung: initial, animate, whileInView (+ viewport), exit, whileHover, transition.
 * Nilai yang didukung: opacity, x, y, scale, rotate, serta properti CSS lain.
 */
const Motion = forwardRef(function Motion(
  {
    tag: Tag = 'div',
    initial,
    animate,
    whileInView,
    viewport,
    exit,
    whileHover,
    transition,
    style,
    children,
    onMouseEnter,
    onMouseLeave,
    ...rest
  },
  ref
) {
  const localRef = useRef(null)
  const presence = useContext(PresenceContext)
  const skipInitialCtx = useContext(SkipInitialContext)
  const reduced = useReducedMotion()

  const target = animate ?? whileInView
  const skipInitial = initial === false || skipInitialCtx || reduced || !target

  const [mounted, setMounted] = useState(skipInitial)
  useEffect(() => {
    if (mounted) return undefined
    let r2 = 0
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setMounted(true))
    })
    return () => {
      cancelAnimationFrame(r1)
      cancelAnimationFrame(r2)
    }
  }, [mounted])

  const inView = useInViewOnce(localRef, {
    margin: viewport?.margin ?? '0px',
    enabled: Boolean(whileInView) && !animate && !skipInitial
  })

  const [hovered, setHovered] = useState(false)
  const [entered, setEntered] = useState(false)
  const isExiting = presence && !presence.isPresent

  // Selesaikan exit setelah transisi berakhir
  useEffect(() => {
    if (!isExiting) return undefined
    if (!exit || reduced) {
      presence.onExitComplete()
      return undefined
    }
    const id = setTimeout(presence.onExitComplete, totalTime(exit.transition ?? transition) + 40)
    return () => clearTimeout(id)
  }, [isExiting]) // eslint-disable-line react-hooks/exhaustive-deps

  const active = animate ? mounted : skipInitial || inView

  // Tandai animasi masuk selesai -> transisi hover berikutnya memakai transisi hover.
  useEffect(() => {
    if (!whileHover || entered || !active) return undefined
    const id = setTimeout(() => setEntered(true), skipInitial ? 0 : totalTime(transition))
    return () => clearTimeout(id)
  }, [active, whileHover, entered]) // eslint-disable-line react-hooks/exhaustive-deps

  let values
  let trans = transition
  if (isExiting && exit) {
    values = exit
    trans = exit.transition ?? transition
  } else if (active || initial === undefined) {
    values = target ?? initial
  } else {
    values = initial
  }

  if (whileHover && (hovered || entered) && !isExiting) {
    const { transition: hoverTrans, ...hv } = whileHover
    if (hovered) values = { ...values, ...hv }
    // default framer-motion untuk transform: spring stiffness 500, damping 25
    trans = hoverTrans ?? { type: 'spring', stiffness: 500, damping: 25 }
  }

  const animStyle = valuesToStyle(values)
  // Transisi hanya aktif setelah mount supaya posisi awal langsung terpasang.
  const cssTransition =
    mounted && !reduced
      ? transitionFor(
          { ...(initial || {}), ...(target || {}), ...(exit || {}), ...(whileHover || {}) },
          trans
        )
      : undefined

  const handleEnter = useCallback(
    (e) => {
      if (whileHover) setHovered(true)
      onMouseEnter?.(e)
    },
    [whileHover, onMouseEnter]
  )
  const handleLeave = useCallback(
    (e) => {
      if (whileHover) setHovered(false)
      onMouseLeave?.(e)
    },
    [whileHover, onMouseLeave]
  )

  const content = (
    <Tag
      ref={setRefs(localRef, ref)}
      style={{
        ...style,
        ...animStyle,
        transition: [cssTransition, style?.transition].filter(Boolean).join(', ') || undefined
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  )

  // Konteks presence hanya berlaku untuk anak langsung; turunan tidak ikut exit.
  return presence ? (
    <PresenceContext.Provider value={null}>{content}</PresenceContext.Provider>
  ) : (
    content
  )
})

export default Motion
