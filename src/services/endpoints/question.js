import api from '../api'
import { removeMany, unwrap, unwrapPage, upload } from '../request'

export const questionService = {
  list: (params) => unwrapPage(api.get('/questions', { params })),
  typeCounts: (params) => unwrap(api.get('/questions/type-counts', { params })),
  get: (id) => unwrap(api.get(`/questions/${id}`)),
  /** Bisa membuat beberapa soal sekaligus. */
  create: (payload) => unwrap(api.post('/questions', payload)),
  update: (id, payload) => unwrap(api.put(`/questions/${id}`, payload)),
  removeMany: (ids) => removeMany('/questions', ids),
  /** Memeriksa file Excel tanpa menyimpan. */
  checkImport: (file) => upload('post', '/questions/import/check', { file })
}
