import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // di default il service worker non salva font e icone: li aggiungo, così il logo resta uguale offline
      workbox: { globPatterns: ['**/*.{js,css,html,woff2,png}'] },
      manifest: {
        name: 'Cartly',
        short_name: 'Cartly',
        description: 'La tua lista di gruppo',
        theme_color: '#000000',
        background_color: '#000000',
        display: 'standalone',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        ]
      }
    })
  ],
})
