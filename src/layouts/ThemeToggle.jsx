// Tombol pilihan tema di header admin & siswa.
import { Dropdown } from 'antd'
import styled from 'styled-components'

import { THEME_OPTIONS, useThemeMode } from '@/context/ThemeModeContext'
import { Icon } from '@/shared/ui'
import { hover } from '@/styles/theme'

const Trigger = styled.button`
  border-radius: 9999px;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.ink};
  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.surface};
    }
  }
  .theme-icon {
    width: 20px;
    height: 20px;
  }
`

export default function ThemeToggle() {
  const { mode, setMode, isDark } = useThemeMode()

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      menu={{
        selectable: true,
        selectedKeys: [mode],
        onClick: ({ key }) => setMode(key),
        items: THEME_OPTIONS.map((o) => ({
          key: o.key,
          label: o.label,
          icon: <Icon name={o.icon} width={16} height={16} />
        }))
      }}
    >
      <Trigger type="button" aria-label="Ganti tema tampilan" title="Ganti tema tampilan">
        <Icon name={isDark ? 'moon' : 'sun'} className="theme-icon" />
      </Trigger>
    </Dropdown>
  )
}
