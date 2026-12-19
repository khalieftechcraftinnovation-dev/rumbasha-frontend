import { theme } from './theme'

// Token Ant Design disesuaikan dengan brand Rumbasha
export const antdTheme = {
  token: {
    colorPrimary: theme.colors.indigo,
    colorLink: theme.colors.indigo,
    colorText: theme.colors.text,
    colorTextSecondary: theme.colors.textMuted,
    colorBorder: theme.colors.border,
    colorSuccess: theme.colors.green,
    colorWarning: theme.colors.orange,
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
      itemSelectedBg: theme.colors.navy,
      itemSelectedColor: '#FFFFFF',
      trackBg: '#FFFFFF'
    },
    Tabs: {
      itemSelectedColor: theme.colors.orange,
      inkBarColor: theme.colors.orange
    },
    // Ukuran panel diturunkan dari controlHeight (44) sehingga kalender jadi raksasa; dikunci di sini.
    DatePicker: {
      cellWidth: 36,
      cellHeight: 28,
      textHeight: 36,
      withoutTimeCellHeight: 40
    },
    Table: {
      headerBg: theme.colors.lavenderLight
    }
  }
}
