import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

const basePath = process.env.BASE_PATH || '/'

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
      manifest: {
        name: '谣言侦探闯关',
        short_name: '谣言侦探',
        theme_color: '#0f1729',
        background_color: '#0f1729',
        display: 'standalone',
        lang: 'zh-CN',
        id: basePath,
        scope: basePath,
        start_url: basePath,
        icons: [
          { src: `${basePath}favicon.png`, sizes: '64x64', type: 'image/png' },
          { src: `${basePath}apple-touch-icon.png`, sizes: '160x160', type: 'image/png' },
        ],
      },
    }),
  ],
})
