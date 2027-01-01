import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { LETTERS, OptionImage } from '@/shared/components/Question'
import RumathWork from '@/shared/components/RumathWork'
import { rumathLayout } from '@/shared/student/rumath'
import { Input } from '@/shared/ui'

import Choice from './Choice'
import Statements from './Statements'

const RumathBox = styled.div`
  border-radius: 16px;
  padding-block: 24px;
  margin-top: 20px;
  display: flex;
  background-color: ${({ theme }) => theme.colors.sidebar};
  justify-content: center;
  overflow-x: auto;
`

const TextBox = styled.div`
  margin-top: 20px;
  .answer-label {
    margin-bottom: 6px;
    display: block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .answer-input {
    height: 48px;
    max-width: 320px;
    font-size: var(--quiz-answer-size, 16px);
    line-height: 1.5;
  }
`

const Choices = styled.div`
  gap: 10px;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  .choices-hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const listOf = (v) =>
  String(v ?? '')
    .split(',')
    .filter((s) => s !== '')

export default function Answer({ question: q, given, onChange }) {
  if (q.type === 'rumath') {
    const layout = rumathLayout(q.prompt)
    const values = given ?? Array(layout.expect.length).fill('')
    return (
      <RumathBox>
        <RumathWork
          layout={layout}
          values={values}
          onChange={(i, digit) => {
            const next = [...values]
            next[i] = digit
            onChange(next)
          }}
        />
      </RumathBox>
    )
  }
  if (q.type === 'isian')
    return (
      <TextBox>
        <label htmlFor="isian" className="answer-label">
          Jawabanmu
        </label>
        <Input
          id="isian"
          autoComplete="off"
          value={given ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Tulis jawaban"
          className="answer-input"
        />
      </TextBox>
    )

  if (q.type === 'tf') return <Statements question={q} given={given} onChange={onChange} />

  const multi = q.type === 'pgk'
  const options = q.type === 'bs' ? ['Benar', 'Salah'] : q.options
  const picked = listOf(given)
  const toggle = (i) => {
    const key = String(i)
    if (!multi) return onChange(key)
    return onChange(
      (picked.includes(key) ? picked.filter((p) => p !== key) : [...picked, key]).join(',')
    )
  }
  return (
    <Choices>
      {multi && <p className="choices-hint">Pilih semua jawaban yang benar.</p>}
      {options.map((o, i) => (
        <Choice
          key={i}
          letter={LETTERS[i]}
          on={picked.includes(String(i))}
          onClick={() => toggle(i)}
        >
          <span>
            <MathText text={typeof o === 'string' ? o : (o.text ?? '')} />
          </span>
          {(o.imageId || o.src) && <OptionImage id={o.imageId} src={o.src} />}
        </Choice>
      ))}
    </Choices>
  )
}
