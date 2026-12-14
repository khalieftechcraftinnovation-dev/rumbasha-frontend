import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useRef
} from 'react'

import { useInViewOnce, useReducedMotion } from './hooks'
import Motion from './Motion'
import { EASE } from './utils'

const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' }

/** Fade + geser saat masuk viewport (setara komponen Reveal di situs asli). */
export const Reveal = forwardRef(function Reveal(
  { delay = 0, y = 28, x = 0, scale = 1, ...rest },
  ref
) {
  return (
    <Motion
      ref={ref}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    />
  )
})

const GroupContext = createContext(null)

/** Grup reveal ber-stagger (setara RevealGroup + RevealItem). Item harus anak langsung. */
export function RevealGroup({ stagger = 0.12, tag: Tag = 'div', children, ...rest }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const inView = useInViewOnce(ref, { margin: VIEWPORT.margin, enabled: !reduced })
  let i = 0
  const items = Children.map(children, (c) =>
    isValidElement(c) ? cloneElement(c, { __index: i++ }) : c
  )
  return (
    <GroupContext.Provider value={{ active: inView || reduced, stagger }}>
      <Tag ref={ref} {...rest}>
        {items}
      </Tag>
    </GroupContext.Provider>
  )
}

export function RevealItem({ y = 28, __index = 0, style, ...rest }) {
  const group = useContext(GroupContext)
  const active = group?.active ?? true
  const delay = (group?.stagger ?? 0) * __index
  return (
    <Motion
      initial={{ opacity: 0, y }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay: active ? delay : 0, ease: EASE }}
      style={style}
      {...rest}
    />
  )
}
