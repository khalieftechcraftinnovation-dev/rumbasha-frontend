import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scroll ke atas saat pindah halaman, atau ke elemen #hash (mis. /#faq).
 * Menunggu sebentar agar section lazy/fetch sempat ter-render.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return undefined
    }
    let tries = 0
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1))
      if (el || tries > 20) {
        clearInterval(id)
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      tries += 1
    }, 80)
    return () => clearInterval(id)
  }, [pathname, hash])

  return null
}
