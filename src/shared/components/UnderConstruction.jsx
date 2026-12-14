import { Button, Empty } from '@/shared/ui'

/** Pengganti sementara untuk halaman yang belum siap. */
export default function UnderConstruction({ back }) {
  return (
    <Empty title="Under Construction" body="Halaman ini sedang kami siapkan. Coba lagi nanti, ya.">
      <Button to={back}>Kembali ke beranda</Button>
    </Empty>
  )
}
