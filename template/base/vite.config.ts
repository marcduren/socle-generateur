import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  define: {
    // Version de l'application (champ "version" de package.json), lue dans le code par __APP_VERSION__.
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  resolve: {
    // Une seule copie de Vue, même si socle-ui est installé par lien symbolique (npm install ../socle-ui).
    dedupe: ['vue'],
  },
})
