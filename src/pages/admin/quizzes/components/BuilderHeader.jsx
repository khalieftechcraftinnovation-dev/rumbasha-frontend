import { ConfigProvider, Steps } from 'antd'
import styled from 'styled-components'

import { useThemeMode } from '@/context/ThemeModeContext'
import { Button, cx, Icon } from '@/shared/ui'

// Langkah dirender memakai Steps antd; ikon bulat dan teksnya disamakan dengan tampilan lama.
const stepsTheme = (c) => ({
  components: {
    Steps: {
      iconSize: 28,
      customIconSize: 28,
      customIconTop: 0,
      titleLineHeight: 20,
      colorTextDescription: c.subtle
    }
  }
})

const Wrapper = styled.div`
  gap: 8px;
  margin-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  .steps {
    margin-right: auto;
  }
  .steps .ant-steps {
    width: auto;
    row-gap: 8px;
    flex-wrap: wrap;
  }
  .steps .ant-steps-item {
    flex: none;
    margin-inline-end: 24px;
    overflow: visible;
  }
  .steps .ant-steps-item:last-child {
    margin-inline-end: 0;
  }
  .steps .ant-steps-item-tail,
  .steps .ant-steps-item-title::after {
    display: none;
  }
  .steps .ant-steps-item-container {
    gap: 10px;
    display: flex;
    align-items: center;
    text-align: left;
  }
  .steps .ant-steps-item-icon {
    margin: 0;
    flex-shrink: 0;
  }
  .steps .ant-steps-item-content {
    min-height: 0;
  }
  .steps .ant-steps-item-title {
    padding-inline-end: 0;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
  }
  .steps .ant-steps-item .ant-steps-item-title,
  .steps .ant-steps-item-container[role='button']:hover .ant-steps-item-title {
    color: ${({ theme }) => theme.colors.ink2};
  }
  .steps .ant-steps-item-active .ant-steps-item-title,
  .steps
    .ant-steps-item-active
    .ant-steps-item-container[role='button']:hover
    .ant-steps-item-title {
    color: ${({ theme }) => theme.colors.ink};
  }
  .steps .ant-steps-item .ant-steps-item-description {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .step-mark {
    border-radius: 9999px;
    width: 28px;
    min-width: 28px;
    height: 28px;
    flex-shrink: 0;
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
  .step-mark.is-done {
    background-color: ${({ theme }) => theme.colors.primaryFill};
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

const STEPS = ['Info quiz', 'Pilih soal', 'Jadwal & hadiah']

export default function BuilderHeader({ step, setStep, canNext, picked, title, saving, save }) {
  const { palette } = useThemeMode()
  const noteOf = (i) =>
    i === 0
      ? 'nama, tipe, jenjang'
      : i === 1
        ? `${picked.length} soal dipilih`
        : 'jam buka, poin, hadiah'

  return (
    <Wrapper>
      <div className="steps">
        <ConfigProvider theme={stepsTheme(palette)}>
          <Steps
            current={step}
            responsive={false}
            onChange={(i) => (i < step || canNext) && setStep(i)}
            items={STEPS.map((name, i) => ({
              title: name,
              description: noteOf(i),
              icon: (
                <span
                  className={cx(
                    'step-mark',
                    i < step ? 'is-done' : i === step ? 'is-current' : 'is-todo'
                  )}
                >
                  {i < step ? <Icon name="check" className="step-check" /> : i + 1}
                </span>
              )
            }))}
          />
        </ConfigProvider>
      </div>
      <Button variant="ghost" to="/admin/quizzes">
        Batal
      </Button>
      <Button
        variant="secondary"
        onClick={() => save(false)}
        disabled={saving || !title || !picked.length}
      >
        Simpan draf
      </Button>
      {step < 2 ? (
        <Button onClick={() => setStep(step + 1)} disabled={!canNext}>
          Lanjut <Icon name="arrow-right" />
        </Button>
      ) : (
        <Button onClick={() => save(true)} disabled={saving}>
          {saving ? 'Menyimpan…' : 'Publish quiz'}
        </Button>
      )}
    </Wrapper>
  )
}
