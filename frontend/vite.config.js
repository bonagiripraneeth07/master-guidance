import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/ws': {
        target: 'http://localhost:8080', // Your Spring Boot backend WebSocket endpoint
        changeOrigin: true,
        ws: true, // This is essential for proxying WebSocket connections
      },
    },
  },
  define: {
    global: 'window', // Polyfill `global` as `window` in the browser
  },
  plugins: [react()],
})
