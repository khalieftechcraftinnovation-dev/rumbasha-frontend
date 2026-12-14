import { useEffect } from 'react'
import styled from 'styled-components'

import PageHero from '@/components/common/PageHero'
import { Reveal } from '@/components/motion'
import { STATIC_PAGES } from '@/content/extras'
import useLocalized from '@/hooks/useLocalized'

const Article = styled(Reveal)`
  margin-inline: auto;
  max-width: 820px;
  padding: 56px 20px 0;

  & > div {
    border-radius: 20px;
    border: 1px solid ${({ theme }) => theme.colors.line};
    background-color: #fff;
    padding: 32px;
    box-shadow: ${({ theme }) => theme.shadows.card};
  }
  p.updated {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${({ theme }) => theme.colors.orange};
  }
  p.body {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
  }
`

/** Halaman tambahan: Syarat & Ketentuan / Kebijakan Privasi (isi konten menyusul). */
export default function StaticPage({ titleKey }) {
  const { l } = useLocalized()
  const page = titleKey.endsWith('privacy') ? STATIC_PAGES.privacy : STATIC_PAGES.terms

  useEffect(() => {
    document.title = `${l(page.title)} — Rumbasha`
  }, [l, page])

  return (
    <>
      <PageHero crumbs={[{ label: page.title }]} eyebrow={page.eyebrow} title={page.title} />
      <Article>
        <div>
          <p className="updated">{l(page.updated)}</p>
          <p className="body">{l(page.body)}</p>
        </div>
      </Article>
    </>
  )
}
