import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState
} from 'react'

import useMediaQuery from '@/hooks/useMediaQuery'
import { darkPalette, lightColors } from '@/styles/theme'

// Kunci & aturan area ini juga dipakai public/theme-init.js; ubah keduanya bersamaan.
const STORAGE_KEY = 'rumbasha-theme'
const APP_AREA = /^\/(admin|student)(\/|$)/
export const THEME_OPTIONS = [
  { key: 'light', label: 'Terang', icon: 'sun' },
  { key: 'dark', label: 'Gelap', icon: 'moon' },
  { key: 'system', label: 'Ikuti sistem', icon: 'monitor' }
]

const read = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return THEME_OPTIONS.some((o) => o.key === value) ? value : 'light'
  } catch {
    return 'light'
  }
}

const ThemeModeContext = createContext(null)

/** `pathname`: mode gelap hanya berlaku di /admin dan /student; halaman publik selalu terang. */
export function ThemeModeProvider({ pathname, children }) {
  const [mode, setModeState] = useState(read)
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)')
  const wantsDark = mode === 'dark' || (mode === 'system' && systemDark)
  const isDark = wantsDark && APP_AREA.test(pathname)

  // Dipasang di <html> karena modal & dropdown antd dirender di body.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  // Ganti mode dari tab lain ikut diterapkan.
  useEffect(() => {
    const sync = (e) => (e.key === STORAGE_KEY || e.key === null) && setModeState(read())
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const setMode = useCallback((next) => {
    setModeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Penyimpanan diblokir: pilihan tetap berlaku sampai halaman dimuat ulang.
    }
  }, [])

  const value = useMemo(
    () => ({ mode, setMode, isDark, palette: isDark ? darkPalette : lightColors }),
    [mode, setMode, isDark]
  )

  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>
}

export const useThemeMode = () => useContext(ThemeModeContext)
