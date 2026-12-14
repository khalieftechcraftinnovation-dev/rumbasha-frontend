import api from '../api'
import { unwrap, unwrapPage } from '../request'

export const announcementService = {
  list: (params) => unwrapPage(api.get('/announcements', { params })),
  get: (id) => unwrap(api.get(`/announcements/${id}`)),
  create: (payload) => unwrap(api.post('/announcements', payload)),
  update: (id, payload) => unwrap(api.put(`/announcements/${id}`, payload)),
  remove: (id) => unwrap(api.delete(`/announcements/${id}`))
}

export const notificationService = {
  list: (params) => unwrapPage(api.get('/student/notifications', { params })),
  unreadCount: () => unwrap(api.get('/student/notifications/unread-count')),
  read: (id) => unwrap(api.post(`/student/notifications/${id}/read`)),
  readAll: () => unwrap(api.post('/student/notifications/read-all'))
}
