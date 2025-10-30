import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({command,mode})=>({
  plugins:[react()],
  server:{
    port:3000,
    proxy:{
      '/api': {
        // when developing locally (no Docker), point to localhost backend
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
}))
