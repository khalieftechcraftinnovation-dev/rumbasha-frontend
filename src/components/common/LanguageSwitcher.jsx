import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { LANGUAGES } from '@/i18n'
import { transition } from '@/styles/mixins'
import { hover } from '@/styles/theme'

// Toggle ID | EN bergaya footer (fitur tambahan; tidak ada di situs asli).
const Group = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 24px;
  border-radius: 8px;
  border: 1px solid ${({ $light }) => ($light ? 'rgb(255 255 255 / 0.18)' : '#e3e5f7')};
  background: ${({ $light }) => ($light ? 'rgb(255 255 255 / 0.08)' : '#fff')};
  padding: 1px;
`

const Option = styled.button`
  height: 20px;
  min-width: 30px;
  border-radius: 6px;
  padding-inline: 7px;
  font-size: 11px;
  line-height: 20px;
  font-weight: 600;
  ${transition}
  color: ${({ $active, $light }) => ($active ? ($light ? '#0e1168' : '#fff') : $light ? 'rgb(255 255 255 / 0.7)' : '#4a4d7a')};
  background: ${({ $active, $light }) => ($active ? ($light ? '#fff' : '#3f4197') : 'transparent')};

  ${hover} {
    &:hover {
      color: ${({ $active, $light }) => ($active ? undefined : $light ? '#fff' : '#0e1168')};
    }
  }
`

export default function LanguageSwitcher({ light = false }) {
  const { i18n } = useTranslation()
  const current = (i18n.resolvedLanguage || 'id').slice(0, 2)
  return (
    <Group $light={light} role="group" aria-label="Language">
      {LANGUAGES.map((lang) => (
        <Option
          key={lang.code}
          type="button"
          $light={light}
          $active={current === lang.code}
          aria-pressed={current === lang.code}
          title={lang.label}
          onClick={() => i18n.changeLanguage(lang.code)}
        >
          {lang.short}
        </Option>
      ))}
    </Group>
  )
}
