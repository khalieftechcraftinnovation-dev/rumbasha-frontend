import { SCHOOL_LOGOS } from '@/content/alumni'
import useLocalized from '@/hooks/useLocalized'

import { Caption, Card, NumBadge } from '../styles'

function SchoolMark({ school, size = 24 }) {
  const src = SCHOOL_LOGOS[school]
  return src ? (
    <img
      src={src}
      alt=""
      width={size * 2}
      height={size * 2}
      style={{ width: size, height: size, flexShrink: 0, objectFit: 'contain' }}
    />
  ) : (
    <NumBadge aria-hidden style={{ width: size, height: size }}>
      {school.match(/\d+/)?.[0]}
    </NumBadge>
  )
}

function QuoteIcon() {
  return (
    <svg viewBox="0 0 32 24" style={{ height: 24, width: 32, color: '#f78433' }} aria-hidden>
      <path
        fill="currentColor"
        d="M0 24V14.4C0 6.1 4.5 1.2 12 0l1.2 3.6C9.1 5 7.2 7.6 7.2 11H13v13H0zm19 0V14.4C19 6.1 23.5 1.2 31 0l1.2 3.6C28.1 5 26.2 7.6 26.2 11H32v13H19z"
      />
    </svg>
  )
}

export default function TestimonialCard({ testimonial: a }) {
  const { l } = useLocalized()

  return (
    <Card>
      <QuoteIcon />
      <blockquote>{l(a.quote)}</blockquote>
      <Caption>
        <img src={a.photo} alt={a.name} width={130} height={130} loading="lazy" />
        <div>
          <p>{a.name}</p>
          <p>
            <SchoolMark school={a.school} />
            <span>{a.school}</span>
          </p>
          <p>{a.branch}</p>
        </div>
      </Caption>
    </Card>
  )
}
