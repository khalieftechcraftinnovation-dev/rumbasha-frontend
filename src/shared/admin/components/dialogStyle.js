// Gaya Modal antd yang disamakan dengan Dialog lama (shared/ui): panel 24px, judul 18px, backdrop blur.
import { theme } from '@/styles/theme'

const c = theme.colors

export const dialogStyles = {
  mask: {
    backdropFilter: 'blur(2px)',
    backgroundColor: `color-mix(in oklab, ${c.overlay} 45%, transparent)`
  },
  content: {
    borderRadius: 24,
    padding: 24,
    boxShadow: '0 24px 60px 0 #0e11682e'
  },
  header: { marginBottom: 16, paddingRight: 32 },
  footer: {
    marginTop: 24,
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8
  }
}

export const DIALOG_WIDTH = { sm: 440, md: 560, lg: 720 }

/** Tombol Modal: tinggi 40px, bulat, tebal 600 (sama dengan Button size md). */
export const dialogButton = { height: 40, borderRadius: 20, paddingInline: 18, fontWeight: 600 }
