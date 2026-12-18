// Pembantu bersama halaman admin yang tersambung ke backend.

export const PER_PAGE = 10

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Aktif' },
  { value: 'inactive', label: 'Nonaktif' }
]

/** Pesan paling spesifik dari error API. */
export const errorText = (error) => error.errors?.[0]?.message ?? error.message

/** Semua pesan error API digabung, mis. penolakan hapus yang dijelaskan per data. */
export const errorLines = (error) =>
  error.errors?.length ? error.errors.map((e) => e.message).join(' ') : error.message

/** Baris dropdown backend ({ value|id, name }) -> opsi select. */
export const toOptions = (rows) =>
  (rows ?? []).map((r) => ({ value: r.value ?? r.id, label: r.name }))
