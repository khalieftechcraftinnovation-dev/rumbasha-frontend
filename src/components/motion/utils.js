// Utilitas konversi nilai animasi (gaya framer-motion) ke CSS transition.

export const EASE = [0.22, 1, 0.36, 1]

const NAMED_EASE = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.42, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.58, 1)',
  easeInOut: 'cubic-bezier(0.42, 0, 0.58, 1)'
}

export function cssEase(ease) {
  if (Array.isArray(ease)) return `cubic-bezier(${ease.join(', ')})`
  if (typeof ease === 'string') return NAMED_EASE[ease] || ease
  return 'cubic-bezier(0, 0, 0.58, 1)'
}

// Perkiraan pegas (spring) framer-motion dengan durasi + cubic-bezier.
export function springToCss({ stiffness = 100, damping = 10, mass = 1 } = {}) {
  const w0 = Math.sqrt(stiffness / mass)
  const zeta = damping / (2 * Math.sqrt(stiffness * mass))
  const settle = zeta < 1 ? 4 / (zeta * w0) : 6 / w0
  const duration = Math.min(1.2, Math.max(0.35, settle))
  let ease
  if (zeta < 0.5) ease = 'cubic-bezier(0.34, 1.7, 0.64, 1)'
  else if (zeta < 0.75) ease = 'cubic-bezier(0.34, 1.45, 0.64, 1)'
  else ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
  return { duration, ease }
}

// Normalisasi objek transition -> { duration, delay, ease }
export function resolveTransition(t = {}) {
  const delay = t.delay ?? 0
  if (t.type === 'spring') {
    const s = springToCss(t)
    return { duration: t.duration ?? s.duration, delay, ease: s.ease }
  }
  return { duration: t.duration ?? 0.3, delay, ease: cssEase(t.ease ?? 'easeOut') }
}

const unit = (v, u = 'px') => (typeof v === 'number' ? `${v}${u}` : v)

const TRANSFORM_KEYS = ['x', 'y', 'scale', 'rotate']

// Ubah nilai { opacity, x, y, scale, rotate, ...css } menjadi objek style React
export function valuesToStyle(values) {
  if (!values) return {}
  const style = {}
  let hasTransform = false
  for (const [k, v] of Object.entries(values)) {
    if (k === 'transition') continue
    if (TRANSFORM_KEYS.includes(k)) {
      hasTransform = true
      continue
    }
    style[k] = v
  }
  if (hasTransform) {
    const x = values.x ?? 0
    const y = values.y ?? 0
    const scale = values.scale ?? 1
    const rotate = values.rotate ?? 0
    const identity =
      (x === 0 || x === '0%') && (y === 0 || y === '0%') && scale === 1 && rotate === 0
    style.transform = identity
      ? 'none'
      : `translateX(${unit(x)}) translateY(${unit(y)}) scale(${scale}) rotate(${unit(rotate, 'deg')})`
  }
  return style
}

const camelToKebab = (s) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

export function transitionFor(values, t) {
  if (!values) return undefined
  const { duration, delay, ease } = resolveTransition(t)
  const props = new Set()
  for (const k of Object.keys(values)) {
    if (k === 'transition' || k === 'zIndex') continue
    props.add(TRANSFORM_KEYS.includes(k) ? 'transform' : camelToKebab(k))
  }
  return [...props].map((p) => `${p} ${duration}s ${ease} ${delay}s`).join(', ')
}

export function totalTime(t) {
  const { duration, delay } = resolveTransition(t)
  return (duration + delay) * 1000
}
