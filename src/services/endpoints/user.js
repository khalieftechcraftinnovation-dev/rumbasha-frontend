import api from '../api'
import { removeMany, unwrap, unwrapPage, upload } from '../request'

export const userService = {
  list: (params) => unwrapPage(api.get('/users', { params })),
  roleCounts: (params) => unwrap(api.get('/users/role-counts', { params })),
  get: (id) => unwrap(api.get(`/users/${id}`)),
  create: (payload) => unwrap(api.post('/users', payload)),
  update: (id, payload) => unwrap(api.put(`/users/${id}`, payload)),
  removeMany: (ids) => removeMany('/users', ids),
  /** Memeriksa file Excel tanpa menyimpan. */
  checkImport: (file) => upload('post', '/users/import/check', { file })
}

export const studentProfileService = {
  get: () => unwrap(api.get('/student/profile')),
  update: (payload) => unwrap(api.put('/student/profile', payload)),
  updateParentContact: (payload) => unwrap(api.put('/student/profile/parent-contact', payload)),
  uploadPhoto: (photo) => upload('post', '/student/profile/photo', { photo }),
  removePhoto: () => unwrap(api.delete('/student/profile/photo'))
}
