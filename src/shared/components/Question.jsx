// Tampilan teks soal beserta gambar & tabelnya — dipakai admin (pratinjau) dan siswa (mengerjakan).
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { useDb } from '@/shared/store'

const SIZES = ['kecil', 'sedang', 'penuh']

const ImageBlock = styled.figure`
  &.is-kecil {
    max-width: 220px;
  }
  &.is-sedang {
    max-width: 380px;
  }
  &.is-penuh {
    width: 100%;
  }

  img {
    width: 100%;
    border-radius: 12px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: #fff;
    object-fit: contain;
  }
`

const TableBlock = styled.figure`
  max-width: 100%;
  overflow-x: auto;

  table {
    min-width: 240px;
    border-collapse: collapse;
    overflow: hidden;
    border-radius: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
  }
  th,
  td {
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    padding: 6px 12px;
    color: ${({ theme }) => theme.colors.ink};
  }
  th {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    text-align: left;
    font-weight: 600;
  }
  td {
    background-color: #fff;
  }
`

const Caption = styled.figcaption`
  margin-top: 4px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
`

const Option = styled.img`
  max-width: 160px;
  max-height: 96px;
  border-radius: 8px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border2};
  background-color: #fff;
  object-fit: contain;
`

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export function useImageSrc() {
  const images = useDb('images')
  return (id) => images?.find((i) => i.id === Number(id))?.src ?? `/images/library/${id}.svg`
}

function Block({ block }) {
  const src = useImageSrc()
  if (block.kind === 'image')
    return (
      <ImageBlock className={`is-${SIZES.includes(block.size) ? block.size : 'sedang'}`}>
        <img src={block.src ?? src(block.imageId)} alt={block.caption ?? ''} loading="lazy" />
        {block.caption && <Caption>{block.caption}</Caption>}
      </ImageBlock>
    )
  const [head, ...body] = block.header ? block.rows : [null, ...block.rows]
  return (
    <TableBlock>
      <table>
        {head && (
          <thead>
            <tr>
              {head.map((c, i) => (
                <th key={i}>
                  <MathText text={c} />
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {body.map((row, r) => (
            <tr key={r}>
              {(row ?? []).map((c, i) => (
                <td key={i}>
                  <MathText text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {block.caption && <Caption>{block.caption}</Caption>}
    </TableBlock>
  )
}

export function OptionImage({ id, src: url }) {
  const src = useImageSrc()
  return id || url ? <Option src={url ?? src(id)} alt="" loading="lazy" /> : null
}

export default function QuestionBody({ prompt, media, className }) {
  const blocks = media?.blocks ?? []
  const at = (pos) =>
    blocks.filter((b) => b.position === pos).map((b, i) => <Block key={pos + i} block={b} />)
  return (
    <Body className={className}>
      {at('atas')}
      <p>
        <MathText text={prompt} />
      </p>
      {at('bawah')}
    </Body>
  )
}

export const LETTERS = 'ABCDEFGH'
export const BS_OPTIONS = ['Benar', 'Salah']

/** Samakan jawaban isian: abaikan huruf besar/kecil, spasi, dan koma desimal. */
export const normalize = (v) =>
  String(v ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(',', '.')

/** Apakah jawaban siswa benar. answer: indeks (pg/bs), "0,2" (pgk), "35|tiga lima" (isian). */
export function isCorrect(question, given) {
  if (given === undefined || given === null || given === '') return false
  if (question.type === 'isian')
    return String(question.answer).split('|').map(normalize).includes(normalize(given))
  if (question.type === 'pgk') {
    const norm = (v) =>
      String(v)
        .split(',')
        .filter(Boolean)
        .map(Number)
        .sort((a, b) => a - b)
        .join(',')
    return norm(question.answer) === norm(given)
  }
  return String(question.answer) === String(given)
}
