import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/openai': {
        target: 'http://localhost:3000', // NestJS 백엔드 주소/포트
        changeOrigin: true,
      },
    },
  },
})
