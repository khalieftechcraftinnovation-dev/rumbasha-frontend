import styled from 'styled-components'

import { Button, Field, Icon, Input } from '@/shared/ui'
import { hover } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 8px;
  max-width: 520px;
  display: flex;
  flex-direction: column;
  .answer {
    gap: 8px;
    display: flex;
    align-items: center;
  }
  .answer-remove {
    border-radius: 9999px;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.subtle};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .answer-remove-icon {
    width: 16px;
    height: 16px;
  }
  .answer-add {
    width: fit-content;
  }
  .answer-note {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .answer-hint {
    margin-top: 8px;
  }
`

export default function ShortAnswers({ accepted, setAccepted, hint, setHint }) {
  return (
    <Wrapper>
      {accepted.map((v, i) => (
        <div key={i} className="answer">
          <Input
            value={v}
            aria-label={`Kunci ${i + 1}`}
            onChange={(e) => setAccepted(accepted.map((a, k) => (k === i ? e.target.value : a)))}
            placeholder={i === 0 ? 'Jawaban benar, mis. 35' : 'Jawaban lain yang juga benar'}
          />
          {accepted.length > 1 && (
            <button
              type="button"
              aria-label="Hapus kunci"
              onClick={() => setAccepted(accepted.filter((_, k) => k !== i))}
              className="answer-remove"
            >
              <Icon name="x" className="answer-remove-icon" />
            </button>
          )}
        </div>
      ))}
      <Button
        variant="ghost"
        size="sm"
        className="answer-add"
        onClick={() => setAccepted([...accepted, ''])}
      >
        <Icon name="plus" /> Tambah jawaban yang diterima
      </Button>
      <p className="answer-note">
        Huruf besar/kecil dan spasi tidak dibedakan. Angka 0,5 sama dengan 0.5.
      </p>
      <Field label="Petunjuk (opsional)" htmlFor="hint" className="answer-hint">
        <Input
          id="hint"
          value={hint}
          onChange={(e) => setHint(e.target.value)}
          placeholder="Hitung satuannya dulu"
        />
      </Field>
    </Wrapper>
  )
}
