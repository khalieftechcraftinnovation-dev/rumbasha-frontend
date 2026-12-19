/**
 * Backend mengirim url file (avatar, gambar) dengan host internal (http://IP:8080/storage/...)
 * yang tidak bisa dibuka dari browser dan diblokir sebagai mixed content di situs https. Ambil
 * path /storage-nya saja; dilayani same-origin lewat proxy (vite.config.js dan vercel.json).
 */
export const storagePath = (url) => {
  if (!url) return null
  try {
    const { pathname, search } = new URL(url, window.location.origin)
    return pathname.startsWith('/storage/') ? pathname + search : url
  } catch {
    return url
  }
}
