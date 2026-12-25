import { Button, Empty } from '@/shared/ui'

/** Pengganti sementara untuk halaman yang belum siap. */
export default function UnderConstruction({
  back,
  title = 'Under Construction',
  body = 'Halaman ini sedang kami siapkan. Coba lagi nanti, ya.',
  backLabel = 'Kembali ke beranda'
}) {
  return (
    <Empty title={title} body={body}>
      <Button to={back}>{backLabel}</Button>
    </Empty>
  )
}
