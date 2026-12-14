// Pembantu bersama untuk service API. Bentuk response backend:
// { status_code, message, data, meta, errors }
import api from './api'

const TRANSFER_TIMEOUT = 120000 // upload & unduh file

/** Ambil isi `data`. */
export const unwrap = (promise) => promise.then((res) => res.data.data)

/** Untuk daftar berpaginasi: { data, meta: { page, per_page, total } }. */
export const unwrapPage = (promise) =>
  promise.then((res) => ({ data: res.data.data ?? [], meta: res.data.meta }))

/** Object biasa -> FormData. Array dikirim sebagai field berulang, nilai kosong dilewati. */
export const toFormData = (payload) => {
  const form = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    ;[value].flat().forEach((item) => {
      if (item !== undefined && item !== null) form.append(key, item)
    })
  })
  return form
}

export const upload = (method, url, payload) =>
  unwrap(api({ method, url, data: toFormData(payload), timeout: TRANSFER_TIMEOUT }))

export const download = (url) =>
  api.get(url, { responseType: 'blob', timeout: TRANSFER_TIMEOUT }).then((res) => res.data)

/** Hapus banyak data sekaligus: body { ids }. */
export const removeMany = (url, ids) => unwrap(api.delete(url, { data: { ids } }))
