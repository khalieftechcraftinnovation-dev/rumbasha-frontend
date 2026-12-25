// Simpan form lewat tombol: validateFields() -> gulir ke field bermasalah -> jalankan handler.
//
//   const { run, formProps } = useFormSubmit(form, async (values) => { ... })
//   <FForm form={form} {...formProps}> ... <Button onClick={run}>Simpan</Button> </FForm>
//
// `run` dipasang di onClick tombol (tanpa type="submit"). `formProps` membuat tombol Enter di kolom
// isian menjalankan `run` yang sama, jadi tidak ada jalur simpan kedua lewat onFinish.
import { useRef } from 'react'

import { firstErrorName, scrollToError } from './scrollToError'

/**
 * handler(values, ...args): dipanggil hanya bila semua aturan form lolos; values = hasil validateFields().
 * run(...args) meneruskan args ke handler, untuk form dengan beberapa tombol simpan:
 *   <Button onClick={() => run('draft')}> / <Button onClick={() => run('published')}>
 * Kalau run dipakai langsung sebagai onClick, argumen pertama handler setelah values adalah event klik.
 * Kembalian handler diteruskan ke pemanggil run().
 * Validasi gagal -> run() mengembalikan false setelah menggulir ke field pertama yang bermasalah.
 * options.onInvalid(error): dipanggil saat validasi gagal (mis. untuk menampilkan pesan di atas form).
 */
export default function useFormSubmit(form, handler, { onInvalid } = {}) {
  // Handler terbaru selalu dipakai tanpa membuat run() berubah tiap render
  const latest = useRef(handler)
  latest.current = handler
  const busy = useRef(false)

  const run = async (...args) => {
    // Klik ganda / Enter berulang saat validasi atau simpan masih berjalan diabaikan
    if (busy.current) return false
    busy.current = true
    try {
      let values
      try {
        values = await form.validateFields()
      } catch (error) {
        onInvalid?.(error)
        scrollToError(form, firstErrorName(error))
        return false
      }
      return await latest.current(values, ...args)
    } finally {
      busy.current = false
    }
  }

  const formProps = {
    // Enter di kolom isian = klik tombol simpan. Capture: berjalan sebelum submit bawaan antd.
    onSubmitCapture: (event) => {
      event.preventDefault()
      event.stopPropagation()
      run()
    }
  }

  return { run, formProps }
}
