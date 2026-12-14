import 'dayjs/locale/id'

import dayjs from 'dayjs'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import id from './locales/id.json'

export const LANGUAGES = [{ code: 'id', label: 'Bahasa Indonesia', short: 'ID' }]

// Multi-bahasa dimatikan sementara: hanya id.json yang dimuat (en.json tetap disimpan).
i18n.use(initReactI18next).init({
  resources: { id: { translation: id } },
  lng: 'id',
  fallbackLng: 'id',
  supportedLngs: ['id'],
  interpolation: { escapeValue: false }
})

document.documentElement.lang = 'id'
dayjs.locale('id')

export default i18n
