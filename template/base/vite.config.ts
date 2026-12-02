import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    // Une seule copie de Vue, même si socle-ui est installé par lien symbolique (npm install ../socle-ui).
    dedupe: ['vue'],
  },
})
