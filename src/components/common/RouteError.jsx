import { useEffect } from 'react'
import { useRouteError } from 'react-router-dom'

import ErrorFallback from './ErrorFallback'

/** `errorElement` router: fallback terakhir bila error tidak tertangkap ErrorBoundary di layout. */
export default function RouteError() {
  const error = useRouteError()

  useEffect(() => {
    console.error('[RouteError]', error)
  }, [error])

  return <ErrorFallback error={error} fullPage />
}
