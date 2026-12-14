import api from '../api'
import { unwrap } from '../request'

export const landingPageService = {
  getPublic: (page) => unwrap(api.get(`/public/landing-pages/${page}`)),
  list: () => unwrap(api.get('/landing-pages')),
  get: (page) => unwrap(api.get(`/landing-pages/${page}`)),
  publish: (page) => unwrap(api.post(`/landing-pages/${page}/publish`)),
  reorderSections: (page, payload) =>
    unwrap(api.put(`/landing-pages/${page}/sections/order`, payload)),
  updateSection: (page, key, payload) =>
    unwrap(api.put(`/landing-pages/${page}/sections/${key}`, payload)),
  setSectionVisibility: (page, key, payload) =>
    unwrap(api.patch(`/landing-pages/${page}/sections/${key}/visibility`, payload))
}
