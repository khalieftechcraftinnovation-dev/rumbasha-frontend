import path from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // Prefix '' ikut memuat variabel tanpa VITE_: dipakai config saja, tidak masuk bundle
  const env = loadEnv(mode, process.cwd(), '')
  const target = env.API_PROXY_TARGET

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },
    server: {
      host: true,
      port: 5173,
      open: true,
      // Diteruskan lewat server dev karena backend belum mengirim header CORS
      proxy: target
        ? {
            '/api/v1': { target, changeOrigin: true },
            '/storage': { target, changeOrigin: true }
          }
        : undefined
    }
  }
})
