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
        name: '色彩记忆配对',
        short_name: '色彩记忆',
        description: '老年大学色彩翻牌记忆游戏',
        theme_color: '#E07A5F',
        background_color: '#FAF7F2',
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
