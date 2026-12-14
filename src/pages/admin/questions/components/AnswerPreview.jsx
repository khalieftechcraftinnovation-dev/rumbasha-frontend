import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import QuestionBody, { BS_OPTIONS, LETTERS, OptionImage } from '@/shared/components/Question'
import { cx } from '@/shared/ui'
import { up } from '@/styles/theme'

const Wrapper = styled.aside`
  ${up.xl} {
    padding-top: 24px;
  }
  .preview-card {
    padding: 16px;
    border-radius: 24px;
    top: 112px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    position: sticky;
    box-shadow: 0 8px 24px 0 #0e11680f;
  }
  .preview-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .preview-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .preview-screen {
    padding: 16px;
    border-radius: 16px;
    margin-top: 12px;
    background-color: ${({ theme }) => theme.colors.sidebar};
  }
  .preview-prompt {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.625;
  }
  .preview-note {
    margin-top: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .preview-options {
    gap: 6px;
    margin-top: 12px;
    display: flex;
    flex-direction: column;
  }
  .preview-option {
    border-radius: 12px;
    gap: 10px;
    padding-inline: 8px;
    padding-block: 6px;
    min-height: 44px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: #ffffff;
    align-items: center;
  }
  .preview-option.is-key {
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.success};
  }
  .preview-letter {
    width: 28px;
    height: 28px;
    display: grid;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    font-weight: 700;
    place-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .preview-letter.is-square {
    border-radius: 6px;
  }
  .preview-letter.is-round {
    border-radius: 8px;
  }
  .preview-option-body {
    gap: 4px;
    display: flex;
    flex-direction: column;
  }
  .preview-bs {
    gap: 8px;
    margin-top: 12px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .preview-bs-item {
    border-radius: 12px;
    height: 44px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: #ffffff;
    font-weight: 600;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .preview-bs-item.is-key {
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.success};
  }
  .preview-input {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 10px;
    margin-top: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    background-color: #ffffff;
    color: ${({ theme }) => theme.colors.faint};
  }
`

export default function AnswerPreview({
  type,
  prompt,
  media,
  options,
  optionImages,
  truth,
  isChoice,
  isKey
}) {
  return (
    <Wrapper>
      <div className="preview-card">
        <p className="preview-title">Pratinjau</p>
        <p className="preview-sub">Tampilan di HP siswa</p>
        <div className="preview-screen">
          <QuestionBody prompt={prompt} media={media} className="preview-prompt" />
          {type === 'pgk' && <p className="preview-note">Pilih semua jawaban yang benar.</p>}
          {isChoice ? (
            <div className="preview-options">
              {options.map((o, i) => (
                <div key={i} className={cx('preview-option', isKey(i) && 'is-key')}>
                  <span className={cx('preview-letter', type === 'pgk' ? 'is-square' : 'is-round')}>
                    {LETTERS[i]}
                  </span>
                  <span className="preview-option-body">
                    <OptionImage id={optionImages[i]} />
                    {(o || !optionImages[i]) && <MathText text={o || '…'} />}
                  </span>
                </div>
              ))}
            </div>
          ) : type === 'bs' ? (
            <div className="preview-bs">
              {BS_OPTIONS.map((label, i) => (
                <div key={label} className={cx('preview-bs-item', truth === String(i) && 'is-key')}>
                  {label}
                </div>
              ))}
            </div>
          ) : (
            <div className="preview-input">Ketik jawaban di sini</div>
          )}
        </div>
      </div>
    </Wrapper>
  )
}
