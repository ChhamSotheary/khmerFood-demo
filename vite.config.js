import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL === '1' ? '/' : '/khmerFood-demo/',
  server: {
    port: 3000,
    open: true
  }
})