import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'

import CtaBanner from '@/components/common/CtaBanner'
import PageHero from '@/components/common/PageHero'
import { OrangeLink, OutlineNavyLink } from '@/components/ui'
import { PROGRAM_LEVELS, PROGRAM_UI } from '@/content/extras'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import useLocalized from '@/hooks/useLocalized'
import NotFoundPage from '@/pages/landing/not-found'

const Buttons = styled.div`
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
`

/** Halaman tambahan /program/:level — status "Segera" seperti menu Program di situs asli. */
export default function ProgramPage() {
  useDocumentTitle('program')
  const { level } = useParams()
  const { l } = useLocalized()
  const info = PROGRAM_LEVELS[level]
  if (!info) return <NotFoundPage overlay />

  const name = l(info.name)
  const fill = (s) => l(s).replace('{level}', name)

  return (
    <>
      <PageHero
        crumbs={[{ label: PROGRAM_UI.crumb }, { label: info.name }]}
        eyebrow={PROGRAM_UI.eyebrow}
        title={{ id: fill(PROGRAM_UI.title), en: fill(PROGRAM_UI.title) }}
        desc={{ id: fill(PROGRAM_UI.desc), en: fill(PROGRAM_UI.desc) }}
      >
        <Buttons>
          <OrangeLink as={Link} to={`/pricing?jenjang=${info.pricing}`}>
            {l(PROGRAM_UI.seePackages)}
          </OrangeLink>
          <OutlineNavyLink as={Link} to="/">
            {l(PROGRAM_UI.backHome)}
          </OutlineNavyLink>
        </Buttons>
      </PageHero>
      <CtaBanner />
    </>
  )
}
