import styled from 'styled-components'

import MathText from '@/components/common/MathText'

// Gambar & tabel pelengkap soal quiz trial.
const Figure = styled.figure`
  margin-top: 12px;
  max-width: ${({ $wide }) => ($wide ? '100%' : '380px')};
  overflow-x: auto;

  img {
    width: 100%;
    border: 1px solid #eceef5;
    border-radius: 12px;
    background: #fff;
  }
  table {
    min-width: 240px;
    border-collapse: collapse;
    font-size: 14px;
  }
  th,
  td {
    border: 1px solid #e3e5f0;
    padding: 6px 12px;
    text-align: left;
    color: #0e1168;
  }
  th {
    background: #eef0ff;
    font-weight: 600;
  }
  figcaption {
    margin-top: 4px;
    font-size: 12px;
    color: #6b6e94;
  }
`

function Table({ rows, header }) {
  const [head, ...body] = header ? rows : [null, ...rows]
  return (
    <table>
      {head && (
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i}>
                <MathText text={cell} />
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {body.map((row, r) => (
          <tr key={r}>
            {row.map((cell, i) => (
              <td key={i}>
                <MathText text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function QuizMedia({ media, position }) {
  const blocks = media?.blocks?.filter((b) => b.position === position) ?? []
  return blocks.map((b, i) => (
    <Figure key={i} $wide={b.size === 'penuh'}>
      {b.kind === 'image' ? (
        <img src={`/images/library/${b.imageId}.svg`} alt={b.caption ?? ''} />
      ) : (
        <Table rows={b.rows} header={b.header} />
      )}
      {b.caption && <figcaption>{b.caption}</figcaption>}
    </Figure>
  ))
}
