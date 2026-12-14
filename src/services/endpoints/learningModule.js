import api from '../api'
import { download, removeMany, unwrap, unwrapPage, upload } from '../request'

/**
 * payload multipart: name, description, page_count, subject_id, subject_field_id, chapter_id,
 * subchapter_id, topic_id, plan_ids (array), status (draft|published), file (PDF).
 */
export const learningModuleService = {
  list: (params) => unwrapPage(api.get('/learning-modules', { params })),
  get: (id) => unwrap(api.get(`/learning-modules/${id}`)),
  create: (payload) => upload('post', '/learning-modules', payload),
  update: (id, payload) => upload('put', `/learning-modules/${id}`, payload),
  removeMany: (ids) => removeMany('/learning-modules', ids),
  file: (id) => download(`/learning-modules/${id}/file`)
}

export const studentModuleService = {
  list: (params) => unwrapPage(api.get('/student/learning-modules', { params })),
  open: (id) => unwrap(api.post(`/student/learning-modules/${id}/open`)),
  file: (id) => download(`/student/learning-modules/${id}/file`)
}
