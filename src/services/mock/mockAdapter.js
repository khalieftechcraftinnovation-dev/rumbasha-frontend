import { AxiosError } from 'axios'

import { routes } from './handlers'

const DELAY = 450

const matchRoute = (method, url) => {
  for (const route of routes) {
    if (route.method !== method) continue
    const keys = []
    const pattern = new RegExp(
      `^${route.path.replace(/:[^/]+/g, (m) => {
        keys.push(m.slice(1))
        return '([^/]+)'
      })}$`
    )
    const found = url.match(pattern)
    if (found) {
      const params = keys.reduce(
        (acc, key, i) => ({ ...acc, [key]: decodeURIComponent(found[i + 1]) }),
        {}
      )
      return { route, params }
    }
  }
  return null
}

/**
 * Adapter axios kustom yang mensimulasikan backend.
 * Handler mengembalikan { status, data }. Status >= 400 diperlakukan sebagai error.
 */
export const mockAdapter = (config) =>
  new Promise((resolve, reject) => {
    const method = (config.method || 'get').toLowerCase()
    const url = (config.url || '').split('?')[0].replace(/^\/api/, '')
    let body = {}
    try {
      body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data || {}
    } catch {
      body = {}
    }

    setTimeout(() => {
      const matched = matchRoute(method, url)
      const result = matched
        ? matched.route.handler({
            params: matched.params,
            query: config.params || {},
            body,
            headers: config.headers
          })
        : { status: 404, data: { message: `Mock route not found: ${method.toUpperCase()} ${url}` } }

      const response = {
        data: result.data,
        status: result.status,
        statusText: String(result.status),
        headers: {},
        config,
        request: {}
      }

      if (result.status >= 400) {
        reject(
          new AxiosError(
            result.data?.message || 'Request failed',
            String(result.status),
            config,
            {},
            response
          )
        )
      } else {
        resolve(response)
      }
    }, DELAY)
  })
