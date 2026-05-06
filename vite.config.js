import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  server: {
    proxy: {
      '/api-cats': {
        target: 'https://api.freeapi.app/api/v1/public/cats',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-cats/, ''),
      },
    },
  },
})
