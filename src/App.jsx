import { App as AntApp, ConfigProvider } from 'antd'
import idID from 'antd/locale/id_ID'
import { useSyncExternalStore } from 'react'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import { AuthProvider } from '@/context/AuthContext'
import { ThemeModeProvider, useThemeMode } from '@/context/ThemeModeContext'
import router from '@/routes'
import { antdThemes } from '@/styles/antdTheme'
import GlobalStyle from '@/styles/GlobalStyle'
import { theme } from '@/styles/theme'

function AntTheme({ children }) {
  const { isDark } = useThemeMode()
  return (
    <ConfigProvider theme={isDark ? antdThemes.dark : antdThemes.light} locale={idID}>
      {children}
    </ConfigProvider>
  )
}

const currentPath = () => router.state.location.pathname

export default function App() {
  const pathname = useSyncExternalStore(router.subscribe, currentPath)

  return (
    <ThemeProvider theme={theme}>
      <ThemeModeProvider pathname={pathname}>
        <AntTheme>
          <AntApp>
            <GlobalStyle />
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
          </AntApp>
        </AntTheme>
      </ThemeModeProvider>
    </ThemeProvider>
  )
}
