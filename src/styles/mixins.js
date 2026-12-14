import { css } from 'styled-components'

/* Transisi bersama: 0.15s dengan easing standar. */
const timing = css`
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 0.15s;
`

export const transition = css`
  transition-property:
    color,
    background-color,
    border-color,
    outline-color,
    text-decoration-color,
    fill,
    stroke,
    opacity,
    box-shadow,
    transform,
    translate,
    scale,
    rotate,
    filter,
    -webkit-backdrop-filter,
    backdrop-filter;
  ${timing}
`

export const transitionColors = css`
  transition-property:
    color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;
  ${timing}
`

export const transitionTransform = css`
  transition-property: transform, translate, scale, rotate;
  ${timing}
`

export const transitionAll = css`
  transition-property: all;
  ${timing}
`
