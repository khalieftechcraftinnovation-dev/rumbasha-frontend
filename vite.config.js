import path from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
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
    proxy: {
      '/api/v1': { target: 'https://api.rumbasha.id', changeOrigin: true },
      '/storage': { target: 'https://api.rumbasha.id', changeOrigin: true }
    }
  }
})
