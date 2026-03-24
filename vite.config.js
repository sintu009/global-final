import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/', // <--- THIS FIXES THE ASSET 404s
  server: {
    // Note: This proxy only works in 'npm run dev'. 
    // It will be ignored in cPanel.
    proxy: {
      '/api/': {
        target: 'https://www.theglobalassist.com/globalblog/wp-json',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})