import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    proxy: {
      '/api/v1': {
        target: 'http://192.168.2.225:6789',
        changeOrigin: true,
        logLevel: 'debug',
        // rewrite: (path) => path.replace(/^\/api/, '/api/proxy/api'),
      }
    }
  }
})
