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
        name: '真假信息小助手',
        short_name: '真假助手',
        theme_color: '#6C63FF',
        background_color: '#F5F3FF',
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
