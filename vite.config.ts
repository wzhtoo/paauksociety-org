import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'
import packageMetadata from './package.json' with { type: 'json' }

// The browser policy is shared with Autoprefixer through package.json.
const { browserslist } = packageMetadata
const cssTargets = browserslist.map((query) => query.replace(/\s*>=\s*/, ''))

export default defineConfig({
  plugins: [
    react(),
    legacy({
      modernTargets: browserslist,
      modernPolyfills: true,
      renderLegacyChunks: false,
    }),
  ],
  build: { cssTarget: cssTargets },
  server: { port: 5180, strictPort: true },
})
