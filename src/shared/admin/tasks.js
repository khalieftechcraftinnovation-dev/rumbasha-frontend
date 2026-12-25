// Task dari Super Admin (backend /tasks). Bentuk item belum ada contohnya di Swagger/Postman, jadi
// beberapa nama field yang wajar diterima. Status bersama untuk semua Admin: pending | completed.
import dayjs from 'dayjs'

import useFetch from '@/hooks/useFetch'
import { taskService } from '@/services'

const person = (v) => (typeof v === 'string' ? v : (v?.name ?? ''))

export function toTask(raw) {
  return {
    id: raw.id,
    text: raw.text ?? raw.content ?? raw.title ?? '',
    done: raw.status === 'completed',
    createdBy: person(raw.created_by),
    createdAt: raw.created_at ?? null,
    changedBy: person(raw.status_updated_by ?? raw.updated_by),
    changedAt: raw.status_updated_at ?? raw.updated_at ?? null
  }
}

export const taskTime = (iso) => (iso ? dayjs(iso).format('D MMM YYYY, HH:mm') : '')

/** Jumlah task berstatus Menunggu (titik di ikon task pada header admin). */
export function usePendingTasks() {
  const { data } = useFetch(() => taskService.list({ per_page: 100 }).catch(() => null), [])
  return (data?.data ?? []).filter((t) => t.status === 'pending').length
}
