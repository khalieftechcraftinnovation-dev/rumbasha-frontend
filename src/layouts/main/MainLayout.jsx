import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import PageLoader from '@/components/common/PageLoader'
import ScrollManager from '@/components/common/ScrollManager'
import WhatsAppFloat from '@/components/common/WhatsAppFloat'

import Footer from './Footer'
import Navbar from './Navbar'
import PromoBar from './PromoBar'

export default function MainLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollManager />
      <PromoBar />
      <Navbar />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat afterHero={pathname === '/'} />
    </>
  )
}
