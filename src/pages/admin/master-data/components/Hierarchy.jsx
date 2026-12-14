import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { subjectTone } from '@/shared/admin/subjects'
import HIERARCHY from '@/shared/data/hierarchy.json'
import { ColorIcon, Icon, useQuery } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

import Counts from './Counts'

const Wrapper = styled.div`
  gap: 12px;
  display: flex;
  flex-direction: column;
  .node {
    border-radius: 16px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: #ffffff;
  }
  .node-head {
    gap: 12px;
    padding-inline: 16px;
    padding-block: 12px;
    display: flex;
    cursor: pointer;
    align-items: center;
    list-style-type: none;
  }
  .node-icon {
    width: 36px;
    height: 36px;
  }
  .node-name {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .node-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .node-caret {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
    ${transition};
  }
  .node-body {
    padding-inline: 16px;
    padding-block: 8px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .branch {
    padding-block: 4px;
  }
  .branch-head {
    border-radius: 12px;
    gap: 8px;
    padding-inline: 8px;
    padding-block: 8px;
    display: flex;
    cursor: pointer;
    align-items: center;
    list-style-type: none;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .branch-caret {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.subtle};
    ${transition};
  }
  .branch-tag {
    border-radius: 6px;
    padding-inline: 6px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .branch-name {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .chapters {
    margin-left: 24px;
    padding-left: 12px;
    border-left-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .chapter {
    padding-block: 6px;
  }
  .chapter-row {
    gap: 8px;
    padding-inline: 8px;
    display: flex;
    align-items: center;
  }
  .kicker {
    font-size: 10px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.faint};
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  .chapter-name {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .chapter-link {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    ${hover} {
      &:hover {
        text-decoration-line: underline;
      }
    }
  }
  .topics {
    gap: 6px;
    margin-top: 6px;
    padding-left: 8px;
    display: flex;
    flex-wrap: wrap;
  }
  .topic {
    border-radius: 8px;
    padding-inline: 8px;
    padding-block: 2px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }

  .node[open] > .node-head > .node-caret {
    rotate: 90deg;
  }
  .branch[open] > .branch-head > .branch-caret {
    rotate: 90deg;
  }
`

const Footnote = styled.p`
  margin-top: 16px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

// Susunan dan hitungan mengikuti situs asli: [nama, pdf, soal, gambar, anak].
export default function Hierarchy() {
  const q = useQuery()
  const pick = (rows, key) => rows.filter(([name]) => !q.get(key) || name === q.get(key))

  return (
    <>
      <Wrapper>
        {pick(HIERARCHY, 'mapel').map(([mapel, pdf, soal, img, bidangs]) => {
          const [bg, color] = subjectTone(mapel)
          return (
            <details key={mapel} className="node">
              <summary className="node-head">
                <ColorIcon mapel={mapel} className="node-icon" />
                <span className="node-name">{mapel}</span>
                <span className="node-count">{bidangs.length} bidang</span>
                <Counts pdf={pdf} soal={soal} img={img} />
                <Icon name="chevron-right" className="node-caret" />
              </summary>
              <div className="node-body">
                {pick(bidangs, 'bidang').map(([bidang, bPdf, bSoal, bImg, babs]) => (
                  <details key={bidang} className="branch">
                    <summary className="branch-head">
                      <Icon name="chevron-right" className="branch-caret" />
                      <span className="branch-tag" style={{ background: bg, color }}>
                        Bidang
                      </span>
                      <span className="branch-name">{bidang}</span>
                      <Counts pdf={bPdf} soal={bSoal} img={bImg} />
                    </summary>
                    <ul className="chapters">
                      {pick(babs, 'bab').map(([bab, cPdf, cSoal, cImg, subs]) => (
                        <li key={bab} className="chapter">
                          <div className="chapter-row">
                            <span className="kicker">Bab</span>
                            <span className="chapter-name">{bab}</span>
                            <Link
                              to={`/admin/questions?${new URLSearchParams({ mapel, bidang, bab })}`}
                              className="chapter-link"
                            >
                              Lihat soal
                            </Link>
                            <Counts pdf={cPdf} soal={cSoal} img={cImg} />
                          </div>
                          {subs.length > 0 && (
                            <div className="topics">
                              <span className="kicker">Subbab</span>
                              {subs.map((name) => (
                                <span key={name} className="topic">
                                  {name}
                                </span>
                              ))}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </details>
          )
        })}
      </Wrapper>
      <Footnote>
        Topik di setiap subbab: Pengantar, Pengertian, Contoh soal, Langkah penyelesaian, Latihan
        mandiri, Rangkuman.
      </Footnote>
    </>
  )
}
