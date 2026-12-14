import styled from 'styled-components'

import { Button, cx, Icon } from '@/shared/ui'

const Wrapper = styled.div`
  gap: 8px;
  margin-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  .steps {
    gap: 24px;
    margin-right: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .step {
    gap: 10px;
    display: flex;
    align-items: center;
    text-align: left;
  }
  .step-mark {
    border-radius: 9999px;
    width: 28px;
    height: 28px;
    display: grid;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    place-items: center;
  }
  .step-check {
    width: 14px;
    height: 14px;
  }
  .step-name {
    display: block;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
  }
  .step-name.is-current {
    color: ${({ theme }) => theme.colors.ink};
  }
  .step-name.is-other {
    color: ${({ theme }) => theme.colors.ink2};
  }
  .step-note {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }

  .step-mark.is-done {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }
  .step-mark.is-current {
    border: 2px solid ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
  .step-mark.is-todo {
    border: 1px solid ${({ theme }) => theme.colors.appBorder};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const STEPS = ['Info quiz', 'Pilih soal', 'Jadwal & kode']

export default function BuilderHeader({ step, setStep, canNext, session, picked, title, save }) {
  return (
    <Wrapper>
      <div className="steps">
        {STEPS.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => (i < step || canNext) && setStep(i)}
            className="step"
          >
            <span
              className={cx(
                'step-mark',
                i < step ? 'is-done' : i === step ? 'is-current' : 'is-todo'
              )}
            >
              {i < step ? <Icon name="check" className="step-check" /> : i + 1}
            </span>
            <span>
              <span className={cx('step-name', i === step ? 'is-current' : 'is-other')}>
                {name}
              </span>
              <span className="step-note">
                {i === 0
                  ? 'nama, tipe, jenjang'
                  : i === 1
                    ? `${picked.length} soal dipilih`
                    : session
                      ? 'kode dibuka'
                      : 'langsung tersedia'}
              </span>
            </span>
          </button>
        ))}
      </div>
      <Button variant="ghost" to="/admin/quizzes">
        Batal
      </Button>
      <Button variant="secondary" onClick={() => save(false)} disabled={!title || !picked.length}>
        Simpan draf
      </Button>
      {step < 2 ? (
        <Button onClick={() => setStep(step + 1)} disabled={!canNext}>
          Lanjut <Icon name="arrow-right" />
        </Button>
      ) : (
        <Button onClick={() => save(true)}>Publish quiz</Button>
      )}
    </Wrapper>
  )
}
