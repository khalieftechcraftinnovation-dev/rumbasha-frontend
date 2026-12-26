import { theme as antd } from 'antd'

import { darkPalette, lightColors, theme } from './theme'

// Token Ant Design disesuaikan dengan brand Rumbasha. Memakai hex (bukan var()) karena antd
// menghitung warna turunan dari token.
const light = {
  token: {
    colorPrimary: lightColors.indigo,
    colorLink: lightColors.indigo,
    colorText: lightColors.text,
    colorTextSecondary: lightColors.textMuted,
    colorBorder: lightColors.border,
    colorSuccess: lightColors.green,
    colorWarning: lightColors.orange,
    fontFamily: theme.font.family,
    borderRadius: 12,
    controlHeight: 44
  },
  components: {
    Button: {
      fontWeight: 600,
      primaryShadow: 'none'
    },
    Collapse: {
      headerBg: '#FFFFFF',
      contentBg: '#FFFFFF'
    },
    Segmented: {
      itemSelectedBg: lightColors.navy,
      itemSelectedColor: '#FFFFFF',
      trackBg: '#FFFFFF'
    },
    Tabs: {
      itemSelectedColor: lightColors.orange,
      inkBarColor: lightColors.orange
    },
    // Ukuran panel diturunkan dari controlHeight (44) sehingga kalender jadi raksasa; dikunci di sini.
    DatePicker: {
      cellWidth: 36,
      cellHeight: 28,
      textHeight: 36,
      withoutTimeCellHeight: 40
    },
    Table: {
      headerBg: lightColors.lavenderLight
    }
  }
}

const c = darkPalette

const dark = {
  algorithm: antd.darkAlgorithm,
  token: {
    ...light.token,
    colorPrimary: c.primaryFill,
    colorLink: c.primary,
    colorText: c.ink,
    colorTextSecondary: c.ink2,
    colorBorder: c.appBorder,
    colorBorderSecondary: c.border2,
    colorBgBase: c.bg,
    colorBgContainer: c.card,
    colorBgElevated: c.card
  },
  components: {
    ...light.components,
    Collapse: { headerBg: c.card, contentBg: c.card },
    Segmented: { itemSelectedBg: c.raised, itemSelectedColor: c.ink, trackBg: c.surface },
    Table: { headerBg: c.sidebar }
  }
}

export const antdThemes = { light, dark }
