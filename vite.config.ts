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
      manifest: {
        name: '药箱管家',
        short_name: '药箱管家',
        theme_color: '#2A9D8F',
        background_color: '#F0F7F5',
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
