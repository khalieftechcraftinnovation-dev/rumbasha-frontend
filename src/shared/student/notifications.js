// Notifikasi siswa = pengumuman teks dari admin (backend /student/notifications/*, tanpa push).
// Bentuk item belum ada contohnya di Swagger/Postman, jadi beberapa nama field yang wajar diterima.
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'

import { notificationService } from '@/services'

const CHANGED = 'rumbasha:notifications-changed'
const notifyChanged = () => window.dispatchEvent(new Event(CHANGED))

/** Item backend -> { id, title, body, at, unread, group }. */
export function toNotification(raw) {
  const flag = (v) => (typeof v === 'boolean' ? v : undefined)
  const read =
    flag(raw.is_read) ?? flag(raw.read) ?? ('read_at' in raw ? Boolean(raw.read_at) : true)
  const at = raw.published_at ?? raw.publish_at ?? raw.created_at ?? null
  return {
    id: raw.id ?? raw.announcement_id,
    title: raw.title ?? '',
    body: raw.content ?? raw.body ?? raw.message ?? '',
    at,
    unread: !read,
    group: at && dayjs().diff(dayjs(at), 'day') < 7 ? 'Minggu ini' : 'Lebih lama'
  }
}

export const readNotification = (id) => notificationService.read(id).then(notifyChanged)
export const readAllNotifications = () => notificationService.readAll().then(notifyChanged)

/** Jumlah pengumuman belum dibaca (badge lonceng); ikut berubah saat ada yang dibaca. */
export function useUnreadCount() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let alive = true
    const load = () =>
      notificationService
        .unreadCount()
        .then((d) => alive && setCount(Number(d?.count ?? d?.unread_count ?? d) || 0))
        .catch(() => alive && setCount(0))
    load()
    window.addEventListener(CHANGED, load)
    return () => {
      alive = false
      window.removeEventListener(CHANGED, load)
    }
  }, [])
  return count
}
