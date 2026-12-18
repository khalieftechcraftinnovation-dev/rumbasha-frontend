// Pembantu bersama untuk halaman preview import (user, soal): baris hasil cek diberi kunci lokal
// supaya bisa diedit/dihapus tanpa bergantung pada urutan. Kunci tidak ikut dikirim ke backend.

let seq = 0

export const withKeys = (items) => items.map((item) => ({ ...item, _key: ++seq }))

export const withoutKey = (row) => {
  const copy = { ...row }
  delete copy._key
  return copy
}

/**
 * Error backend `users[3].username` -> milik baris ke-4 (collection = 'users').
 * Hasil: { byRow: { key: [{ field, message }] }, rest: [pesan tanpa baris] }
 */
export function mapSaveErrors(errors, rows, collection) {
  const pattern = new RegExp(`^${collection}\\[(\\d+)\\]\\.?(.*)$`)
  const byRow = {}
  const rest = []
  errors.forEach((e) => {
    const hit = pattern.exec(String(e.field ?? ''))
    const row = hit && rows[Number(hit[1])]
    if (row) (byRow[row._key] ??= []).push({ field: hit[2], message: e.message })
    else rest.push(e.message)
  })
  return { byRow, rest }
}
