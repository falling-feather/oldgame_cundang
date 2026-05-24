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
        name: '花色记忆园',
        short_name: '花色记忆',
        description: '老年大学花色翻牌记忆训练',
        theme_color: '#3d6b4f',
        background_color: '#f4f0e8',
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
