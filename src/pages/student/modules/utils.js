import { App } from 'antd'
import { useCallback } from 'react'

import { errorText } from '@/shared/admin/apiHelpers'
import { MAPEL } from '@/shared/curriculum'
import { downloadModule } from '@/shared/student/modules'

/** Unduh PDF dari backend; modul terkunci tidak bisa diunduh. */
export function useDownload() {
  const { message } = App.useApp()
  return useCallback(
    (m) => {
      if (m.locked) return message.warning('Modul ini di luar paketmu.')
      return downloadModule(m)
        .then(({ stamped }) => {
          if (!stamped) message.warning('PDF diunduh tanpa logo Rumbasha.')
        })
        .catch((e) => message.error(errorText(e)))
    },
    [message]
  )
}

export const link = (params) =>
  `/student/modules?${new URLSearchParams(Object.entries(params).filter(([, v]) => v))}`

/** Daftar mapel yang ada di data, urut sesuai kurikulum lalu abjad. */
export const mapelOptions = (materials) => {
  const rank = (n) => {
    const i = MAPEL.indexOf(n)
    return i < 0 ? MAPEL.length : i
  }
  return [...new Set(materials.map((m) => m.mapel))].sort(
    (a, b) => rank(a) - rank(b) || a.localeCompare(b)
  )
}

/** Nama unik dari satu field modul, mengikuti urutan pertama muncul (urutan kurikulum). */
export const uniqueOf = (list, key) => [...new Set(list.map((m) => m[key]).filter(Boolean))]
