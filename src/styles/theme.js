// Design tokens — diambil persis dari CSS rumbasha.vercel.app (Tailwind v4 @theme).
// Dipakai oleh styled-components (ThemeProvider) dan Ant Design (ConfigProvider).

import { darkColors } from './darkColors'

const palette = {
  navy: '#0e1168',
  indigo: '#3f4197',
  indigo700: '#373a9f',
  orange: '#f78433',
  orange600: '#e05f05',
  peach: '#fdbd91',
  lavender: '#f4f5ff',
  lavender200: '#e0e2f6',
  chip: '#eef0fb',
  ring: '#eef0fc',
  line: '#e3e5f7',
  lineStrong: '#c9cbeb',
  muted: '#4a4d7a',
  muted2: '#6b6e99',
  soft: '#d9daff',
  footerLink: '#b9bbe6',
  whatsapp: '#13a65a',
  whatsappHover: '#0f8f4d',
  promoRed: '#bc4253',
  primary: '#3f4197',
  primary2: '#5558c9',
  primarySoft: '#eef0ff',
  ink: '#0e1168',
  ink2: '#4a4d72',
  subtle: '#6b6e94',
  faint: '#9a9cb8',
  appBorder: '#e3e5f0', // --color-border (dipakai area aplikasi: quiz, login, dashboard)
  border2: '#eceef5',
  surface: '#f4f5fa',
  sidebar: '#f8f9fc',
  accent: '#f78433',
  accentInk: '#c25a12',
  accentSoft: '#fff0e3',
  orangeHover: '#ff9248',
  success: '#16a34a',
  successInk: '#15803d',
  successSoft: '#e6f6ec',
  warning: '#d97706',
  warningInk: '#b45309',
  warningSoft: '#fff6db',
  destructive: '#dc2626',
  destructiveInk: '#c62828',
  destructiveSoft: '#fdecec',
  infoSoft: '#e8f2ff',
  cream: '#fff7dd',
  white: '#ffffff',
  black: '#000000',

  // Token permukaan & isian (lihat darkColors.js untuk nilai mode gelap)
  bg: '#ffffff',
  card: '#ffffff',
  raised: '#ffffff',
  primaryFill: '#3f4197',
  primarySoftHover: '#e3e6ff',
  inkSurface: '#0e1168',
  overlay: '#0e1168',
  borderStrong: '#c9cbe0',
  successTint: '#e9f7ef',
  destructiveSoftHover: '#fbdcdc',
  highlight: '#fafbff',
  chip2: '#eceef2',
  chip2Ink: '#5b5f6e',
  podium2: '#eef1f7',
  podium3: '#fdeee2',
  subjectIndigo: '#3f4197'
}

// Token yang punya nilai gelap dipakai lewat CSS variable (`--c-nama`, didefinisikan di GlobalStyle).
// Ant Design tidak bisa menghitung turunan warna dari var(): untuk itu pakai lightColors/darkPalette.
const allColors = {
  ...palette,
  // Alias lama (dipakai halaman tambahan: dashboard, program, dll.)
  navyDark: '#05073a',
  indigoSoft: palette.primary2,
  lavenderLight: palette.lavender,
  orangeDark: palette.orange600,
  orangeSoft: palette.accentSoft,
  red: palette.destructive,
  green: palette.success,
  text: palette.navy,
  textMuted: palette.muted,
  textLight: palette.muted2,
  border: palette.line
}

export const lightColors = allColors
export const darkPalette = { ...allColors, ...darkColors }

export const themedKeys = Object.keys(darkColors)

export const theme = {
  colors: {
    ...allColors,
    ...Object.fromEntries(themedKeys.map((key) => [key, `var(--c-${key})`]))
  },
  fonts: {
    sans: 'var(--font-inter), ui-sans-serif, system-ui, sans-serif',
    tight: 'var(--font-inter-tight), var(--font-inter), ui-sans-serif, system-ui, sans-serif',
    math: '"Times New Roman", Times, "Liberation Serif", serif'
  },
  shadows: {
    cta: '0 8px 20px 0 #f784334d',
    card: '0 16px 40px 0 #0e116814',
    photo: '0 14px 30px 0 #0e11682e',
    badge: '0 8px 20px 0 #0e11681a',
    float: '0 12px 32px 0 #0e116824',
    xl2: '0 25px 50px -12px #00000040'
  },
  // cubic-bezier yang dipakai framer-motion di situs asli
  ease: {
    out: 'cubic-bezier(0.22, 1, 0.36, 1)',
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    decelerate: 'cubic-bezier(0, 0, 0.2, 1)'
  },
  // Alias lama
  gradients: {
    orange: 'linear-gradient(180deg, #ffa86b, #f78433)',
    indigo: 'linear-gradient(135deg, #3f4197, #0e1168)',
    footer: 'linear-gradient(135deg, #0e1168 0%, #1c2190 55%, #2b2fa8 100%)',
    hero: palette.lavender
  },
  radius: { sm: '8px', md: '12px', lg: '18px', xl: '24px', pill: '9999px' },
  shadow: {
    sm: '0 8px 20px 0 #0e11681a',
    md: '0 16px 40px 0 #0e116814',
    lg: '0 12px 32px 0 #0e116824',
    orange: '0 8px 20px 0 #f784334d'
  },
  font: { family: 'var(--font-inter), ui-sans-serif, system-ui, sans-serif' },
  container: '1200px',
  breakpoints: { sm: '576px', md: '768px', lg: '992px', xl: '1200px' }
}

// Breakpoint Tailwind (min-width): sm 640, md 768, lg 1024, xl 1280
export const up = {
  sm: '@media (min-width: 40rem)',
  md: '@media (min-width: 48rem)',
  lg: '@media (min-width: 64rem)',
  xl: '@media (min-width: 80rem)'
}

// Varian max-* Tailwind (width < breakpoint)
export const down = {
  sm: '@media (max-width: 39.99rem)',
  md: '@media (max-width: 47.99rem)',
  lg: '@media (max-width: 63.99rem)',
  xl: '@media (max-width: 79.99rem)'
}

// Hover hanya untuk perangkat yang mendukung hover (sama seperti Tailwind v4)
export const hover = '@media (hover: hover)'

// Alias lama (max-width) untuk halaman tambahan
export const media = {
  sm: `@media (max-width: ${theme.breakpoints.sm})`,
  md: `@media (max-width: ${theme.breakpoints.md})`,
  lg: `@media (max-width: ${theme.breakpoints.lg})`,
  xl: `@media (max-width: ${theme.breakpoints.xl})`
}
