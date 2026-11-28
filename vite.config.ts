import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'
import packageMetadata from './package.json' with { type: 'json' }
import { readFileSync } from 'node:fs'

// The browser policy is shared with Autoprefixer through package.json.
const { browserslist } = packageMetadata
const cssTargets = browserslist.map((query) => query.replace(/\s*>=\s*/, ''))

export default defineConfig({
  plugins: [
    {
      name: 'society-palette',
      transformIndexHtml() {
        const palette = readFileSync(new URL('./src/palette.css', import.meta.url), 'utf8')
        const background = palette.match(/--color-ivory:\s*(#[\da-f]+);/i)?.[1]
        if (!background) throw new Error('The shared palette must define --color-ivory.')
        return [
          {
            tag: 'meta',
            attrs: { name: 'theme-color', content: background },
            injectTo: 'head-prepend' as const,
          },
        ]
      },
    },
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
