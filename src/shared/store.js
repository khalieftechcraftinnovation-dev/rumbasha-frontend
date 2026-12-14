// "Backend" lokal area aplikasi: data awal dari situs asli, perubahan disimpan di localStorage.
// Ganti fungsi-fungsi di sini dengan panggilan API bila backend sungguhan sudah ada.
import { useSyncExternalStore } from 'react'

const KEY = 'rumbasha_db_v1'
const listeners = new Set()
let saved = read()
const seeds = {}
const cache = {}

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {
    /* penyimpanan penuh / diblokir: perubahan tetap berlaku selama tab terbuka */
  }
}

/** Daftarkan data awal (dipanggil oleh modul data admin/siswa). */
export function seed(values) {
  Object.assign(seeds, values)
}

export const get = (name) => (name in saved ? saved[name] : seeds[name])

export function set(name, value) {
  saved = { ...saved, [name]: typeof value === 'function' ? value(get(name)) : value }
  cache[name] = undefined
  persist()
  listeners.forEach((l) => l())
}

export function reset() {
  saved = {}
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* abaikan */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useDb(name) {
  return useSyncExternalStore(subscribe, () => get(name))
}

/* ---------- Operasi koleksi (baris ber-id) ---------- */

export const nextId = (name) => Math.max(0, ...get(name).map((r) => r.id)) + 1

export function insert(name, row) {
  const created = { id: nextId(name), ...row }
  set(name, (rows) => [created, ...rows])
  return created
}

export const update = (name, id, patch) =>
  set(name, (rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)))

export const remove = (name, id) => set(name, (rows) => rows.filter((r) => r.id !== id))
