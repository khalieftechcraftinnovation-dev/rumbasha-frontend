import api from '../api'
import { removeMany, unwrap, unwrapPage } from '../request'

export const masterDataService = {
  list: (params) => unwrapPage(api.get('/master-data', { params })),
  counts: (params) => unwrap(api.get('/master-data/counts', { params })),
  get: (id) => unwrap(api.get(`/master-data/${id}`)),
  create: (payload) => unwrap(api.post('/master-data', payload)),
  update: (id, payload) => unwrap(api.put(`/master-data/${id}`, payload)),
  removeMany: (ids) => removeMany('/master-data', ids)
}

export const branchService = {
  list: (params) => unwrap(api.get('/branches', { params })),
  get: (id) => unwrap(api.get(`/branches/${id}`)),
  create: (payload) => unwrap(api.post('/branches', payload)),
  update: (id, payload) => unwrap(api.put(`/branches/${id}`, payload)),
  removeMany: (ids) => removeMany('/branches', ids)
}

export const dropdownService = {
  /**
   * type: education_level, grade, subject, subject_field, chapter, subchapter, topic,
   * difficulty, question_type, quiz_type, subscription_plan, dll.
   * Sebagian type wajib menyertakan id induk (mis. chapter butuh subject_field_id).
   */
  get: (type, params) => unwrap(api.get(`/dropdowns/${type}`, { params }))
}
