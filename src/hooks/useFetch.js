import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Hook sederhana untuk memanggil service async.
 * @param {Function} fetcher fungsi yang mengembalikan Promise
 * @param {Array} deps dependency untuk re-fetch
 */
export default function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const mounted = useRef(true)

  const run = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const data = await fetcher()
      if (mounted.current) setState({ data, loading: false, error: null })
    } catch (error) {
      if (mounted.current) setState({ data: null, loading: false, error })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    mounted.current = true
    run()
    return () => {
      mounted.current = false
    }
  }, [run])

  return { ...state, refetch: run }
}
