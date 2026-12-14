// Ikon UI & dekorasi SVG dari situs asli. Prop `uid` membuat id gradien unik per instance.

export const ChevronDown = (p) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden {...p}>
    <path
      d="M4 6l4 4 4-4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const ArrowLeft = (p) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden {...p}>
    <path
      d="M30 10L16 24l14 14"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const ArrowRight = (p) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden {...p}>
    <path
      d="M18 10l14 14-14 14"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const PlusIcon = (p) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden {...p}>
    <path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const PlayIcon = (p) => (
  <svg viewBox="0 0 100 100" fill="none" aria-hidden {...p}>
    <circle cx="50" cy="50" r="46" stroke="rgb(255 255 255 / 0.8)" strokeWidth="5" />
    <path d="M40 30l32 20-32 20z" fill="rgb(255 255 255 / 0.85)" />
  </svg>
)

export const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path
      d="M12 3C8.78 2.99 5.81 4.71 4.2 7.49c-1.61 2.79-1.61 6.22 0 9.01L3 21l4.6-1.21c3.28 1.9 7.4 1.52 10.3-.93 2.89-2.45 3.94-6.45 2.62-10C19.2 5.3 15.79 2.96 12 3z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M9 8.5C9 12 12 15 15.5 15l1-1.5-2-1-1 .79c-1.06-.4-1.9-1.24-2.3-2.29L12 10l-1-2z"
      fill="currentColor"
    />
  </svg>
)

export const InstagramIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <rect x="2" y="2" width="14" height="14" rx="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="13" cy="5" r="1" fill="currentColor" />
  </svg>
)

export const TikTokIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <path
      d="M11.6 2h-2.3v9.7a2.1 2.1 0 11-2.1-2.1c.2 0 .4 0 .6.1V7.3a4.4 4.4 0 103.8 4.4V6.9a5.3 5.3 0 003 1V5.6a3 3 0 01-3-3.6z"
      fill="currentColor"
    />
  </svg>
)

export const YouTubeIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <rect x="2" y="4" width="15" height="11" rx="4" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 7.2v4.6l4-2.3z" fill="currentColor" />
  </svg>
)

export const FacebookIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <path
      d="M10.3 16V9.8h2.1l.3-2.4h-2.4V5.9c0-.7.2-1.2 1.2-1.2h1.3V2.6c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.7H5.6v2.4h2.1V16z"
      fill="currentColor"
    />
  </svg>
)

export const PhoneIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <path
      d="M3.75 2.25H6l1.5 3.75-1.88 1.12a8.3 8.3 0 005.25 5.25L12 10.5l3.75 1.5v2.25a1.5 1.5 0 01-1.5 1.5A12 12 0 012.25 3.75a1.5 1.5 0 011.5-1.5z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
)

export const MailIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <rect
      x="2.25"
      y="3.75"
      width="13.5"
      height="10.5"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M2.25 5.25L9 9.75l6.75-4.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
)

export const PinIcon = (p) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <path
      d="M9 15.75s5.25-4.66 5.25-9A5.25 5.25 0 009 1.5a5.25 5.25 0 00-5.25 5.25c0 4.34 5.25 9 5.25 9z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="6.75" r="1.87" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

/* ---------- Dekorasi ---------- */

const DOT_X = [0, 22.84, 45.69, 68.53, 91.38]
export const DotsDecor = ({ uid, ...p }) => (
  <svg viewBox="0 0 96 38" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient
        id={`${uid}-dots`}
        x1="0"
        y1="0"
        x2="96"
        y2="38"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#8757b0" />
        <stop offset="1" stopColor="#e0bdf7" />
      </linearGradient>
    </defs>
    {[0, 16.72, 33.44].map((y) =>
      DOT_X.map((x) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="4.61" height="4.55" fill={`url(#${uid}-dots)`} />
      ))
    )}
  </svg>
)

export const PlusDecor = ({ uid, ...p }) => (
  <svg viewBox="0 0 59.8 19.56" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient id={`${uid}-plus`} x1="1" y1="0" x2="0" y2="1">
        <stop stopColor="#e0bdf7" />
        <stop offset="1" stopColor="#b48ad6" />
      </linearGradient>
    </defs>
    <path d="M19.56 12.35V7.19h-7.21V0H7.2v7.19H0v5.16h7.2v7.21h5.15v-7.21z" fill="#f78433" />
    <path
      d="M52.59 12.35h7.21V7.19h-7.21V0h-5.15v7.19h-7.2v5.16h7.2v7.21h5.15z"
      fill={`url(#${uid}-plus)`}
    />
  </svg>
)

const ZIG_X = [127.75, 113.64, 99.54, 85.43, 71.33, 57.22, 43.12, 29.02, 14.91, 0.81]
export const ZigDecor = ({ uid, ...p }) => (
  <svg viewBox="0 0 128.55 43.43" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient
        id={`${uid}-zig`}
        x1="0"
        y1="0"
        x2="128.55"
        y2="0"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#ffad44" />
        <stop offset="1" stopColor="#fe893e" />
      </linearGradient>
    </defs>
    {[
      [31.9, 41.7],
      [16.81, 26.62],
      [1.72, 11.53]
    ].map(([lo, hi]) => (
      <polyline
        key={lo}
        points={ZIG_X.map((x, i) => `${x},${i % 2 === 0 ? hi : lo}`).join(' ')}
        stroke={`url(#${uid}-zig)`}
        strokeWidth="2.83"
      />
    ))}
  </svg>
)

export const HeroBlob = ({ uid, ...p }) => (
  <svg viewBox="6806 262 628 425" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient id={`${uid}-blob`} x1="0.44" y1="0.05" x2="0.48" y2="1.03">
        <stop stopColor="#f58432" />
        <stop offset="1" stopColor="#404394" />
      </linearGradient>
    </defs>
    <path
      d="M7176.08 494.67c-19.52-119.97-42.85-291.83-241.87-212.8-106.65 42.35-263.29 389.89 93.32 404.17 356.62 14.28 475.17-191.37 370.9-291.82-104.27-100.45-202.83 220.41-222.35 100.45z"
      fill={`url(#${uid}-blob)`}
    />
  </svg>
)

const PROGRAM_BLOB_PATH =
  'M6988.57 2140.99H7415v455.36h-115.5c-62.18 0-79.95-72.86-133.25-91.07-62.19-20.04-106.61-63.75-137.71-136.61-39.97-240.53-31.09-244.28-39.97-253.39z'

const floatSlow = { animation: 'float 9s ease-in-out infinite' }
const floatAnim = { animation: 'float 6s ease-in-out infinite' }

export const ProgramBlob = ({ uid, palette: c, ...p }) => (
  <svg
    viewBox="6949 2141 466 360"
    fill="none"
    preserveAspectRatio="xMaxYMid slice"
    aria-hidden
    {...p}
  >
    <defs>
      <linearGradient id={`${uid}-blob`} x1="0" y1="0.05" x2="1" y2="1">
        <stop stopColor={c.from} />
        <stop offset="0.45" stopColor={c.mid} />
        <stop offset="1" stopColor={c.to} />
      </linearGradient>
      <radialGradient id={`${uid}-glow`} cx="0.72" cy="0.35" r="0.55">
        <stop stopColor={c.bubble} stopOpacity="0.75" />
        <stop offset="1" stopColor={c.bubble} stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d={PROGRAM_BLOB_PATH} fill={`url(#${uid}-blob)`} />
    <path d={PROGRAM_BLOB_PATH} fill={`url(#${uid}-glow)`} />
    <circle cx="7307.6" cy="2220" r="57.9" fill={c.bubble} opacity="0.45" />
    <circle cx="7369.63" cy="2261.36" r="33.09" fill={c.bubbleSoft} opacity="0.4" />
    <circle cx="7274.51" cy="2290.31" r="11.58" fill={c.bubbleSoft} opacity="0.7" />
    <circle cx="7191.8" cy="2273.77" r="4.97" fill="#fff" opacity="0.6" />
    <circle cx="7348.95" cy="2430.92" r="74.44" fill={c.accent} opacity="0.25" />
    <circle cx="7084.27" cy="2232.41" r="3.31" fill="#fff" opacity="0.7" />
    <circle
      className="motion-safe-anim"
      style={floatSlow}
      cx="7051.25"
      cy="2295.82"
      r="74.46"
      fill="#fcd56c"
      opacity="0.9"
    />
    <g className="motion-safe-anim" style={floatAnim}>
      <path d="M7147.14 2186.62l24.81-12.41 24.82 12.41-24.82 12.4z" fill="#7fb5f5" />
      <path d="M7147.14 2186.62l24.81 12.4v33.09l-24.81-12.41z" fill="#3e86e8" />
      <path d="M7171.95 2199.02l24.82-12.4v33.08l-24.82 12.41z" fill="#2563c9" />
    </g>
    <path
      d="M6985.44 2367.91l-19.49-9.09a3.3 3.3 0 00-4.4 1.6l-9.09 19.49a3.3 3.3 0 001.6 4.4l19.5 9.09a3.3 3.3 0 004.39-1.6l9.09-19.49a3.3 3.3 0 00-1.6-4.4z"
      fill={c.bubbleSoft}
      opacity="0.85"
    />
  </svg>
)

export const BoltDecor = ({ uid, ...p }) => (
  <svg viewBox="6639.5 758 39 58.77" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient id={`${uid}-side`} x1="0.08" y1="0.06" x2="0.83" y2="1">
        <stop stopColor="#f78433" />
        <stop offset="1" stopColor="#e05f05" />
      </linearGradient>
      <linearGradient id={`${uid}-face`} x1="0.18" y1="0.04" x2="0.76" y2="0.96">
        <stop stopColor="#ffe067" />
        <stop offset="1" stopColor="#fec34a" />
      </linearGradient>
      <linearGradient id={`${uid}-shine`} x1="0.23" y1="0.04" x2="0.73" y2="0.93">
        <stop stopColor="#fff6c8" stopOpacity="0.9" />
        <stop offset="1" stopColor="#ffe067" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M6666.74 761.2l-23.5 29.92h14.95l-6.41 25.64 26.72-34.19h-16.03l8.55-21.37z"
      fill={`url(#${uid}-side)`}
    />
    <path
      d="M6663 758l-23.5 29.91h14.95l-6.41 25.65 26.71-34.2h-16.02l8.55-21.36z"
      fill={`url(#${uid}-face)`}
    />
    <path
      d="M6663 758l-23.5 29.91h14.95l4.28-8.55h-7.48L6667.28 758z"
      fill={`url(#${uid}-shine)`}
    />
  </svg>
)

export const PyramidDecor = ({ uid, ...p }) => (
  <svg viewBox="7400 3277 147 93" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient id={`${uid}-a`} x1="0.29" y1="0.15" x2="0.82" y2="0.98">
        <stop stopColor="#c3c4ea" />
        <stop offset="1" stopColor="#9fa0d7" />
      </linearGradient>
      <linearGradient id={`${uid}-b`} x1="0.15" y1="0.06" x2="0.91" y2="0.8">
        <stop stopColor="#9fa0d7" />
        <stop offset="1" stopColor="#5b5db0" />
      </linearGradient>
      <linearGradient id={`${uid}-c`} x1="0.11" y1="0.04" x2="1" y2="0.93">
        <stop stopColor="#7c7ec6" />
        <stop offset="1" stopColor="#3f4197" />
      </linearGradient>
      <linearGradient id={`${uid}-d`} x1="0.91" y1="0.07" x2="0.15" y2="0.93">
        <stop stopColor="#3f4197" />
        <stop offset="1" stopColor="#2e307a" />
      </linearGradient>
    </defs>
    <path d="M7400.79 3368.96l104.31.66-7.51-49.59z" fill={`url(#${uid}-a)`} />
    <path d="M7400.79 3368.96l96.8-48.93-58.8-41.03z" fill={`url(#${uid}-b)`} />
    <path d="M7546.48 3277.54l-41.38 92.08-7.51-49.59z" fill={`url(#${uid}-c)`} />
    <path d="M7546.48 3277.54l-48.89 42.49-58.8-41.03z" fill={`url(#${uid}-d)`} />
  </svg>
)

export const RingDecor = ({ uid, ...p }) => (
  <svg viewBox="6072 3589 208.03 147.07" fill="none" aria-hidden {...p}>
    <defs>
      <linearGradient id={`${uid}-a`} x1="0" y1="0.03" x2="1" y2="1">
        <stop stopColor="#ffc9a3" />
        <stop offset="1" stopColor="#f78433" />
      </linearGradient>
      <linearGradient id={`${uid}-b`} x1="1" y1="0.03" x2="0" y2="1">
        <stop stopColor="#f78433" />
        <stop offset="1" stopColor="#e05f05" />
      </linearGradient>
      <linearGradient id={`${uid}-c`} x1="0" y1="0.23" x2="1" y2="0.68">
        <stop stopColor="#e05f05" />
        <stop offset="1" stopColor="#f78433" />
      </linearGradient>
      <linearGradient id={`${uid}-d`} x1="1" y1="0.23" x2="0" y2="0.68">
        <stop stopColor="#d76a1a" />
        <stop offset="1" stopColor="#f58432" />
      </linearGradient>
      <linearGradient id={`${uid}-e`} x1="0.28" y1="-0.08" x2="0.72" y2="1.12">
        <stop stopColor="#ffe067" />
        <stop offset="1" stopColor="#fec34a" />
      </linearGradient>
    </defs>
    <path d="M6086.02 3653.93l91.47 65.22-1.95 17.35-91.47-65.22z" fill={`url(#${uid}-a)`} />
    <path d="M6177.49 3719.15l103.7-43.21-1.96 17.35-103.69 43.21z" fill={`url(#${uid}-b)`} />
    <path d="M6129.39 3658.83l57.64-24.25-1.96 17.35-57.63 24.24z" fill={`url(#${uid}-c)`} />
    <path d="M6187.03 3634.58l50.79 36.47-1.96 17.35-50.79-36.47z" fill={`url(#${uid}-d)`} />
    <path
      d="M6189.72 3610.73l91.47 65.21-103.7 43.21-91.47-65.22zm-2.69 23.85l-57.64 24.25 50.79 36.47 57.64-24.25z"
      fill={`url(#${uid}-e)`}
      fillRule="evenodd"
    />
  </svg>
)
