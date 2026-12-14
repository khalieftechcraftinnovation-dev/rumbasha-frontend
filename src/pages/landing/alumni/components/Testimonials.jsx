import { useState } from 'react'

import { Reveal } from '@/components/motion'
import { Accent, SectionTitle } from '@/components/ui'
import { ALUMNI_UI, BRANCH_FILTERS, TESTIMONIALS } from '@/content/alumni'
import useLocalized from '@/hooks/useLocalized'

import { Container, FilterBtn, Filters, Masonry, Testimonials as Section } from '../styles'
import TestimonialCard from './TestimonialCard'

export default function Testimonials() {
  const { l } = useLocalized()
  const [filter, setFilter] = useState('Semua')
  const list =
    filter === 'Semua' ? TESTIMONIALS : TESTIMONIALS.filter((a) => a.branch.endsWith(filter))

  return (
    <Section>
      <Container>
        <Reveal style={{ textAlign: 'center' }}>
          <SectionTitle>
            {l(ALUMNI_UI.testimonialsA)}
            <Accent>Rumbasha</Accent>
          </SectionTitle>
        </Reveal>
        <Filters role="group" aria-label={l(ALUMNI_UI.filterLabel)}>
          {BRANCH_FILTERS.map((f) => (
            <FilterBtn
              key={f}
              type="button"
              aria-pressed={filter === f}
              $active={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === 'Semua' ? l(ALUMNI_UI.all) : f}
            </FilterBtn>
          ))}
        </Filters>
        <Masonry>
          {list.map((a, i) => (
            <TestimonialCard key={`${a.name}-${a.school}-${i}`} testimonial={a} />
          ))}
        </Masonry>
      </Container>
    </Section>
  )
}
