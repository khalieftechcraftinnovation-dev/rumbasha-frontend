// Tampilan teks soal beserta gambar & tabelnya — dipakai admin (pratinjau) dan siswa (mengerjakan).
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { useDb } from '@/shared/store'
import { Icon } from '@/shared/ui'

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
    background-color: #fff;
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
    border-collapse: separate;
    border-spacing: 0;
    overflow: hidden;
    border-radius: 12px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    font-size: var(--quiz-table-size, 14px);
    line-height: ${1.25 / 0.875};
  }
  th,
  td {
    border-width: 0 1px 1px 0;
    border-color: ${({ theme }) => theme.colors.appBorder};
    padding: 6px 12px;
    color: ${({ theme }) => theme.colors.ink};
  }
  tr > :last-child {
    border-right-width: 0;
  }
  table > :last-child > tr:last-child > * {
    border-bottom-width: 0;
  }
  th {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    text-align: left;
    font-weight: 600;
  }
  td {
    background-color: ${({ theme }) => theme.colors.card};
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

// Pengatur urutan di pratinjau admin: baris sendiri di atas tiap bagian (tidak menimpa isi, tanpa hover)
const Movable = styled.div`
  .part-move {
    gap: 2px;
    margin-bottom: 4px;
    padding: 2px 4px 2px 10px;
    display: flex;
    align-items: center;
    border-radius: 9999px;
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .part-move-name {
    flex: 1 1 0%;
  }
  .part-move button {
    width: 24px;
    height: 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 9999px;
    background: transparent;
    color: ${({ theme }) => theme.colors.ink2};
    cursor: pointer;
  }
  .part-move button:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .part-move button:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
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

/**
 * parts: bagian soal berurutan sesuai display_order ([{ kind: 'text', text } | blok gambar | blok tabel]).
 * Tanpa parts (sesi lama): teks soal dengan gambar di atas dan tabel di bawah (prompt + media).
 */
export default function QuestionBody({ prompt, media, parts, className, reorder }) {
  if (parts?.length) {
    const render = (part, i) =>
      part.kind === 'text' ? (
        <p key={part.part ?? i}>
          <MathText text={part.text} />
        </p>
      ) : (
        <Block key={part.part ?? i} block={part} />
      )
    // reorder = { onMove(index, step), labels }: hanya dipakai pratinjau admin, siswa tidak melihatnya
    const movable = reorder && parts.length > 1
    return (
      <Body className={className}>
        {parts.map((part, i) =>
          movable ? (
            <Movable key={part.part ?? i}>
              <span className="part-move">
                <span className="part-move-name">
                  {i + 1}. {reorder.labels?.[part.part] ?? part.part}
                </span>
                <button
                  type="button"
                  disabled={i === 0}
                  aria-label={`Naikkan ${reorder.labels?.[part.part] ?? part.part}`}
                  onClick={() => reorder.onMove(i, -1)}
                >
                  <Icon name="arrow-up" />
                </button>
                <button
                  type="button"
                  disabled={i === parts.length - 1}
                  aria-label={`Turunkan ${reorder.labels?.[part.part] ?? part.part}`}
                  onClick={() => reorder.onMove(i, 1)}
                >
                  <Icon name="arrow-down" />
                </button>
              </span>
              {render(part, i)}
            </Movable>
          ) : (
            render(part, i)
          )
        )}
      </Body>
    )
  }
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
