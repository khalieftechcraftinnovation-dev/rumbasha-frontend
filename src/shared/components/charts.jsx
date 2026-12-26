// Grafik SVG (garis & batang) — port dari komponen asli.
import { useRef, useState } from 'react'
import styled from 'styled-components'

const ColumnBox = styled.div`
  position: relative;
  .column-svg {
    width: 100%;
    user-select: none;
  }
`

const LineBox = styled.div`
  position: relative;
  .legend {
    gap: 16px;
    margin-bottom: 8px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .legend-item {
    gap: 6px;
    display: flex;
    align-items: center;
  }
  .legend-swatch {
    border-radius: 9999px;
    height: 2px;
    width: 16px;
  }
  .line-svg {
    width: 100%;
    user-select: none;
    touch-action: none;
  }
`

const Tooltip = styled.div`
  border-radius: 12px;
  padding-inline: 12px;
  padding-block: 8px;
  min-width: 120px;
  top: 24px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.appBorder};
  position: absolute;
  background-color: ${({ theme }) => theme.colors.card};
  pointer-events: none;
  z-index: 10;
  translate: calc(50% * -1) 0;
  box-shadow: 0 24px 60px 0 #0e11682e;
  .tooltip-label {
    margin-bottom: 4px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .tooltip-row {
    gap: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .tooltip-series {
    gap: 6px;
    display: flex;
    align-items: center;
  }
  .tooltip-dot {
    border-radius: 9999px;
    width: 8px;
    height: 8px;
  }
  .tooltip-value {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
`

const COLORS = ['#5558C9', '#E36A20']
const GRID = 'var(--c-border2)'
const AXIS = 'var(--c-subtle)'

const niceMax = (v) => {
  const p = 10 ** Math.floor(Math.log10(v))
  return Math.ceil(v / p) * p
}
const fmt = (v) => v.toLocaleString('id-ID', { maximumFractionDigits: 1 })

export function ColumnChart({ data, height = 220, highlight, unit = '' }) {
  const [hover, setHover] = useState(null)
  const max = niceMax(Math.max(1, ...data.map((d) => d.value)))
  const band = 556 / data.length
  const bar = Math.min(24, 0.5 * band)
  const y = (v) => 18 + (1 - v / max) * (height - 46)
  return (
    <ColumnBox>
      <svg
        viewBox={`0 0 600 ${height}`}
        className="column-svg"
        role="img"
        aria-label="Grafik batang"
      >
        {[0, max / 2, max].map((v) => (
          <g key={v}>
            <line x1={36} x2={592} y1={y(v)} y2={y(v)} stroke={GRID} />
            <text x={28} y={y(v) + 4} textAnchor="end" fontSize={11} fill={AXIS}>
              {v >= 1000 ? `${Math.round(v / 100) / 10}K` : Math.round(v)}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = 36 + band * i + band / 2
          const top = y(d.value)
          const r = Math.min(4, Math.max(0, y(0) - top))
          return (
            <g
              key={d.label}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <rect x={cx - band / 2} y={18} width={band} height={height - 46} fill="transparent" />
              <path
                d={`M${cx - bar / 2},${y(0)} V${top + r} Q${cx - bar / 2},${top} ${cx - bar / 2 + r},${top} H${cx + bar / 2 - r} Q${cx + bar / 2},${top} ${cx + bar / 2},${top + r} V${y(0)} Z`}
                fill={i === highlight ? COLORS[1] : COLORS[0]}
                opacity={hover === null || hover === i ? 1 : 0.55}
              />
              {(i === highlight || hover === i) && (
                <text
                  x={cx}
                  y={top - 6}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={600}
                  fill="var(--c-ink)"
                >
                  {fmt(d.value)}
                  {unit}
                </text>
              )}
              <text x={cx} y={height - 8} textAnchor="middle" fontSize={11} fill={AXIS}>
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </ColumnBox>
  )
}

export function LineChart({ labels, series, height = 240, max: fixedMax, unit = '' }) {
  const [at, setAt] = useState(null)
  const ref = useRef(null)
  const all = series.flatMap((s) => s.values.filter((v) => v !== null))
  const max = fixedMax ?? niceMax(Math.max(1, ...all))
  const px = (i) => 36 + (712 * i) / Math.max(1, labels.length - 1)
  const py = (v) => 10 + (1 - v / max) * (height - 36)
  const move = (e) => {
    const box = ref.current.getBoundingClientRect()
    const i = Math.round(
      ((((e.clientX - box.left) / box.width) * 760 - 36) / 712) * (labels.length - 1)
    )
    setAt(Math.max(0, Math.min(labels.length - 1, i)))
  }
  return (
    <LineBox>
      {series.length > 1 && (
        <div className="legend">
          {series.map((s, i) => (
            <span key={s.name} className="legend-item">
              <span className="legend-swatch" style={{ background: COLORS[i] }} /> {s.name}
            </span>
          ))}
        </div>
      )}
      <svg
        ref={ref}
        viewBox={`0 0 760 ${height}`}
        className="line-svg"
        onPointerMove={move}
        onPointerLeave={() => setAt(null)}
        role="img"
        aria-label={`Grafik ${series.map((s) => s.name).join(' dan ')}`}
      >
        {[0, max / 4, max / 2, (3 * max) / 4, max].map((v) => (
          <g key={v}>
            <line x1={36} x2={748} y1={py(v)} y2={py(v)} stroke={GRID} />
            <text x={28} y={py(v) + 4} textAnchor="end" fontSize={11} fill={AXIS}>
              {Math.round(v)}
            </text>
          </g>
        ))}
        {labels.map((label, i) =>
          i % Math.ceil(labels.length / 7) === 0 || i === labels.length - 1 ? (
            <text
              key={label + i}
              x={px(i)}
              y={height - 6}
              textAnchor="middle"
              fontSize={11}
              fill={AXIS}
            >
              {label}
            </text>
          ) : null
        )}
        {series.map((s, n) => {
          const d = s.values
            .map((v, i) =>
              v === null
                ? ''
                : `${i && s.values[i - 1] !== null ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`
            )
            .join(' ')
          const first = s.values.findIndex((v) => v !== null)
          const last = s.values.length - 1 - [...s.values].reverse().findIndex((v) => v !== null)
          return (
            <g key={s.name}>
              {n === 0 && first >= 0 && (
                <path
                  d={`${d} L${px(last)},${py(0)} L${px(first)},${py(0)} Z`}
                  fill={COLORS[n]}
                  opacity={0.1}
                />
              )}
              <path
                d={d}
                fill="none"
                stroke={COLORS[n]}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {s.values.map((v, i) =>
                v !== null &&
                (s.values[i - 1] ?? null) === null &&
                (s.values[i + 1] ?? null) === null ? (
                  <circle
                    key={i}
                    cx={px(i)}
                    cy={py(v)}
                    r={4}
                    fill={COLORS[n]}
                    stroke="var(--c-card)"
                    strokeWidth={2}
                  />
                ) : null
              )}
            </g>
          )
        })}
        {at !== null && (
          <g>
            <line x1={px(at)} x2={px(at)} y1={10} y2={height - 26} stroke="var(--c-borderStrong)" />
            {series.map((s, n) =>
              s.values[at] === null ? null : (
                <circle
                  key={s.name}
                  cx={px(at)}
                  cy={py(s.values[at])}
                  r={5}
                  fill={COLORS[n]}
                  stroke="var(--c-card)"
                  strokeWidth={2}
                />
              )
            )}
          </g>
        )}
      </svg>
      {at !== null && (
        <Tooltip style={{ left: `${(px(at) / 760) * 100}%` }}>
          <p className="tooltip-label">{labels[at]}</p>
          {series.map((s, n) => (
            <p key={s.name} className="tooltip-row">
              <span className="tooltip-series">
                <span className="tooltip-dot" style={{ background: COLORS[n] }} /> {s.name}
              </span>
              <span className="tooltip-value">
                {s.values[at] === null ? '–' : `${fmt(s.values[at])}${unit}`}
              </span>
            </p>
          ))}
        </Tooltip>
      )}
    </LineBox>
  )
}
