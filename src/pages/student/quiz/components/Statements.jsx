// Soal benar/salah: tiap pernyataan dijawab sendiri-sendiri. Jawaban disimpan sebagai "1,0," (1 = benar,
// 0 = salah, kosong = belum dijawab), urut sama dengan pernyataan.
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { OptionImage } from '@/shared/components/Question'
import { cx } from '@/shared/ui'
import { transition } from '@/styles/mixins'

const Wrapper = styled.div`
  gap: 12px;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  .statements-hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .statement {
    border-radius: 16px;
    padding: 12px;
    gap: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .statement-text {
    font-size: var(--quiz-answer-size, inherit);
    min-width: 200px;
    gap: 6px;
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
    color: ${({ theme }) => theme.colors.ink};
  }
  .statement-pick {
    gap: 8px;
    display: flex;
  }
  .statement-btn {
    border-radius: 12px;
    padding-inline: 16px;
    height: 40px;
    font-size: 14px;
    font-weight: 600;
    ${transition};
  }
  .statement-btn.is-on {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
  }
  .statement-btn.is-off {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
`

export default function Statements({ question: q, given, onChange }) {
  const values = Array.from(
    { length: q.options.length },
    (_, i) => String(given ?? '').split(',')[i] ?? ''
  )
  const set = (i, v) => onChange(values.map((x, k) => (k === i ? v : x)).join(','))
  return (
    <Wrapper>
      <p className="statements-hint">Tentukan setiap pernyataan benar atau salah.</p>
      {q.options.map((o, i) => (
        <div key={i} className="statement">
          <span className="statement-text">
            <MathText text={o.text} />
            {o.src && <OptionImage src={o.src} />}
          </span>
          <span className="statement-pick" role="group" aria-label={`Pernyataan ${i + 1}`}>
            {[
              ['1', 'Benar'],
              ['0', 'Salah']
            ].map(([v, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={values[i] === v}
                onClick={() => set(i, v)}
                className={cx('statement-btn', values[i] === v ? 'is-on' : 'is-off')}
              >
                {label}
              </button>
            ))}
          </span>
        </div>
      ))}
    </Wrapper>
  )
}
