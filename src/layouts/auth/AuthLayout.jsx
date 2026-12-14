import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import ScrollManager from '@/components/common/ScrollManager'

/** Layout polos tanpa navbar/footer — dipakai halaman Login. */
export default function AuthLayout() {
  return (
    <>
      <ScrollManager />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </>
  )
}
