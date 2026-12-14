import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'

/**
 * Konten data (src/data) memakai field multi-bahasa: { id: '...', en: '...' }.
 * Hook ini mengembalikan fungsi `l(field)` yang memilih teks sesuai bahasa aktif.
 * Jika field berupa string biasa, langsung dikembalikan.
 */
export default function useLocalized() {
  const { i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage || i18n.language || 'id').slice(0, 2)

  const l = useCallback(
    (field) => {
      if (field == null) return ''
      if (typeof field === 'string' || Array.isArray(field)) return field
      return field[lang] ?? field.id ?? ''
    },
    [lang]
  )

  return { l, lang }
}
