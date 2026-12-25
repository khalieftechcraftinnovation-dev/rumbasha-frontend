// Gulir ke field yang bermasalah. Form.validateFields() yang dipanggil manual (tombol simpan di luar
// <Form onFinish>) tidak menggulir sendiri, jadi dipanggil dari catch: scrollToError(form, err).
const SCROLL = { behavior: 'smooth', block: 'center' }

/** Nama field pertama yang gagal dari error validateFields ({ errorFields }); undefined bila tidak ada. */
export const firstErrorName = (error) => error?.errorFields?.[0]?.name

/** Gulir ke field `name` (string atau array nama). Mengembalikan true bila ada field yang dituju. */
export function scrollToError(form, name) {
  if (!name) return false
  // Tunggu pesan error tampil dulu supaya posisi akhirnya sudah benar
  requestAnimationFrame(() => form.scrollToField(name, SCROLL))
  return true
}

export { SCROLL as SCROLL_OPTIONS }
