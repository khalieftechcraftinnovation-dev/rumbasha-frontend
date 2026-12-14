import api from '../api'
import { removeMany, unwrap, unwrapPage, upload } from '../request'

export const imageService = {
  list: (params) => unwrapPage(api.get('/images', { params })),
  categoryCounts: (params) => unwrap(api.get('/images/category-counts', { params })),
  get: (id) => unwrap(api.get(`/images/${id}`)),
  /**
   * payload: { files (1-10 File), category (question|banner|landing), name, subject_id,
   * subject_field_id, chapter_id, subchapter_id, topic_id }
   */
  upload: (payload) => upload('post', '/images', payload),
  removeMany: (ids) => removeMany('/images', ids)
}
