import { App as AntApp, ConfigProvider } from 'antd'
import idID from 'antd/locale/id_ID'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import { AuthProvider } from '@/context/AuthContext'
import router from '@/routes'
import { antdTheme } from '@/styles/antdTheme'
import GlobalStyle from '@/styles/GlobalStyle'
import { theme } from '@/styles/theme'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <ConfigProvider theme={antdTheme} locale={idID}>
        <AntApp>
          <GlobalStyle />
          <AuthProvider>
            <RouterProvider router={router} />
          </AuthProvider>
        </AntApp>
      </ConfigProvider>
    </ThemeProvider>
  )
}
