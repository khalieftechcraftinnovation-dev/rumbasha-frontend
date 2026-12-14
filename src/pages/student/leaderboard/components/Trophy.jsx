import { PODIUM } from './constants'

export default function Trophy({ rank, className }) {
  const [light, mid, dark] = PODIUM[rank]
  const id = `tr-${rank}`
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <path
        d="M9 8H5.5a1 1 0 0 0-1 1.1c.3 3.6 2.3 6 5.6 6.6M23 8h3.5a1 1 0 0 1 1 1.1c-.3 3.6-2.3 6-5.6 6.6"
        fill="none"
        stroke={dark}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 5h15v6.5a7.5 7.5 0 0 1-15 0z"
        fill={`url(#${id})`}
        stroke={dark}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 7.5v4"
        stroke="#fff"
        strokeOpacity=".7"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="m16 7.6 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"
        fill="#fff"
        fillOpacity=".9"
      />
      <path
        d="M14.2 18.6h3.6l.6 4.4h-4.8z"
        fill={mid}
        stroke={dark}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <rect
        x="10"
        y="23"
        width="12"
        height="4.5"
        rx="1.4"
        fill={`url(#${id})`}
        stroke={dark}
        strokeWidth="1.2"
      />
    </svg>
  )
}
