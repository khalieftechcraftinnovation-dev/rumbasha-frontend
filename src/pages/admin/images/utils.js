export const CATEGORY_LABEL = { question: 'Soal', banner: 'Banner', landing: 'Landing' }

// Banner dan Landing sengaja dinonaktifkan dulu: belum ada halaman yang memakainya
export const DISABLED_CATEGORIES = ['banner', 'landing']

export const SORT_OPTIONS = [
  { value: 'oldest', label: 'Terlama' },
  { value: 'name', label: 'Nama (A–Z)' },
  { value: 'largest', label: 'Terbesar' }
]

// Batas dari backend: 1-10 file per upload, maks 5 MB per file
export const MAX_FILES = 10
export const MAX_MB = 5
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp']

export const formatSize = (bytes) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`

export { hierarchyText } from '@/shared/admin/imageHierarchy'

/** Kode soal yang memakai gambar ini. */
export const usedText = (image) => {
  const used = (image.used_by ?? []).map((u) => u.code ?? u)
  return used.length ? `Dipakai: ${used.join(', ')}` : ''
}

/** Link yang bisa ditempel di tempat lain (url dari backend bisa relatif terhadap server). */
export const absoluteUrl = (url) => new URL(url, window.location.origin).href
