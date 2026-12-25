// Jumlah baris per halaman di panel admin: hanya 10 / 25 / 50 / 100, disimpan di URL (?baris=)
// supaya ikut tersimpan saat halaman dimuat ulang atau tautannya dibagikan.
// Backend membatasi per_page maksimal 100.
import { useQuery } from '@/shared/ui'

export const PAGE_SIZES = [10, 25, 50, 100]

/** fallback = ukuran bawaan halaman; nilai di luar PAGE_SIZES (di URL maupun fallback) jatuh ke 10. */
export function usePageSize(fallback = PAGE_SIZES[0]) {
  const q = useQuery()
  const size = Number(q.get('baris'))
  if (PAGE_SIZES.includes(size)) return size
  return PAGE_SIZES.includes(fallback) ? fallback : PAGE_SIZES[0]
}
