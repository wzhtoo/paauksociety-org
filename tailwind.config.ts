import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wine: 'var(--color-wine)',
        'wine-dark': 'var(--color-wine-dark)',
        gold: 'var(--color-gold)',
        ivory: 'var(--color-ivory)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
      },
      fontFamily: { sans: ['var(--font-sans)'], serif: ['var(--font-serif)'] },
    },
  },
  plugins: [],
} satisfies Config
