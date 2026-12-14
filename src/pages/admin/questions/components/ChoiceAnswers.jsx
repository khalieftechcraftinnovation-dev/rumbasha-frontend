import styled from 'styled-components'

import { LETTERS, OptionImage } from '@/shared/components/Question'
import { Button, cx, Icon, Input } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 8px;
  display: flex;
  flex-direction: column;
  .choice {
    gap: 8px;
    display: flex;
    align-items: flex-start;
  }
  .choice-key {
    width: 36px;
    height: 36px;
    display: grid;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 700;
    place-items: center;
    flex-shrink: 0;
  }
  .choice-key.is-square {
    border-radius: 8px;
  }
  .choice-key.is-round {
    border-radius: 12px;
  }
  .choice-key.is-on {
    background-color: ${({ theme }) => theme.colors.success};
    color: #ffffff;
  }
  .choice-key.is-off {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .choice-check {
    width: 16px;
    height: 16px;
  }
  .choice-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .choice-input {
    font-size: 13px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
  .choice-image {
    gap: 8px;
    margin-top: 8px;
    display: flex;
    align-items: center;
  }
  .choice-tool {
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
  .choice-tool-icon {
    width: 16px;
    height: 16px;
  }
  .choice-badge {
    border-radius: 12px;
    gap: 4px;
    padding-inline: 8px;
    padding-block: 4px;
    margin-top: 6px;
    display: none;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    align-items: center;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.successInk};
    ${up.sm} {
      display: inline-flex;
    }
  }
  .choice-badge-icon {
    width: 12px;
    height: 12px;
  }
  .choice-add {
    width: fit-content;
  }
`

export default function ChoiceAnswers({
  type,
  options,
  setOptions,
  optionImages,
  setOptionImages,
  isKey,
  setSingle,
  multi,
  setMulti,
  setPicker
}) {
  const removeOption = (i) => {
    setOptions(options.filter((_, k) => k !== i))
    setOptionImages(optionImages.filter((_, k) => k !== i))
    setSingle((v) => (Number(v) === i ? '0' : Number(v) > i ? String(Number(v) - 1) : v))
    setMulti((v) => v.filter((k) => k !== i).map((k) => (k > i ? k - 1 : k)))
  }

  return (
    <Wrapper>
      {options.map((o, i) => {
        const on = isKey(i)
        return (
          <div key={i} className="choice">
            <button
              type="button"
              aria-pressed={on}
              aria-label={`${on ? 'Batalkan' : 'Jadikan'} ${LETTERS[i]} kunci`}
              onClick={() =>
                type === 'pg'
                  ? setSingle(String(i))
                  : setMulti(on ? multi.filter((k) => k !== i) : [...multi, i])
              }
              className={cx(
                'choice-key',
                type === 'pgk' ? 'is-square' : 'is-round',
                on ? 'is-on' : 'is-off'
              )}
            >
              {type === 'pgk' && on ? <Icon name="check" className="choice-check" /> : LETTERS[i]}
            </button>
            <div className="choice-body">
              <Input
                value={o}
                onChange={(e) => setOptions(options.map((v, k) => (k === i ? e.target.value : v)))}
                placeholder={
                  optionImages[i] ? 'Teks opsi (opsional karena ada gambar)' : 'Teks opsi'
                }
                className="choice-input"
              />
              {optionImages[i] && (
                <div className="choice-image">
                  <OptionImage id={optionImages[i]} />
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setOptionImages(optionImages.map((v, k) => (k === i ? null : v)))
                    }
                  >
                    <Icon name="x" /> Hapus gambar
                  </Button>
                </div>
              )}
            </div>
            <button
              type="button"
              aria-label={`Gambar untuk opsi ${LETTERS[i]}`}
              onClick={() => setPicker({ target: 'option', index: i })}
              className="choice-tool"
            >
              <Icon name="image-plus" className="choice-tool-icon" />
            </button>
            {on && (
              <span className="choice-badge">
                <Icon name="check" className="choice-badge-icon" /> Kunci
              </span>
            )}
            {options.length > 2 && (
              <button
                type="button"
                aria-label="Hapus opsi"
                onClick={() => removeOption(i)}
                className="choice-tool"
              >
                <Icon name="x" className="choice-tool-icon" />
              </button>
            )}
          </div>
        )
      })}
      {options.length < 8 && (
        <Button
          variant="ghost"
          size="sm"
          className="choice-add"
          onClick={() => setOptions([...options, ''])}
        >
          <Icon name="plus" /> Tambah opsi
        </Button>
      )}
    </Wrapper>
  )
}
