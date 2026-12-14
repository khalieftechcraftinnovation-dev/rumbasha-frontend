import { createElement } from 'react'
import styled from 'styled-components'

import { ICONS } from './icons.data'

const Svg = styled.svg`
  display: block;
  vertical-align: middle;
`

const ALIAS = { home: 'house' }

/** Ikon lucide: <Icon name="search" className="search-icon" /> */
export default function Icon({ name, sw = 2, ...rest }) {
  const nodes = ICONS[name] ?? ICONS[ALIAS[name]] ?? []
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {nodes.map(([tag, attrs], i) => createElement(tag, { key: i, ...attrs }))}
    </Svg>
  )
}
