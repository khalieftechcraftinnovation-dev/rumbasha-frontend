import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

/** Set <title> berdasarkan key i18n `meta.*`. */
export default function useDocumentTitle(key) {
  const { t, i18n } = useTranslation()
  useEffect(() => {
    document.title = t(`meta.${key}`)
  }, [key, t, i18n.language])
}
