import { storagePath } from '@/utils/url'

import api from '../api'
import { removeMany, unwrap, unwrapPage, upload } from '../request'

// url dari backend memakai host internal, jadi diubah ke path /storage agar bisa dimuat browser
const withUrl = (image) => (image ? { ...image, url: storagePath(image.url) } : image)

export const imageService = {
  list: (params) =>
    unwrapPage(api.get('/images', { params })).then((page) => ({
      ...page,
      data: page.data.map(withUrl)
    })),
  categoryCounts: (params) => unwrap(api.get('/images/category-counts', { params })),
  get: (id) => unwrap(api.get(`/images/${id}`)).then(withUrl),
  /**
   * payload: { files (1-10 File), category (question|banner|landing), name, subject_id,
   * subject_field_id, chapter_id, subchapter_id, topic_id }
   */
  upload: (payload) =>
    upload('post', '/images', payload).then((res) =>
      Array.isArray(res) ? res.map(withUrl) : withUrl(res)
    ),
  removeMany: (ids) => removeMany('/images', ids)
}
