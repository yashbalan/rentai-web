import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'c-teal':    '#89A8B2',
        'c-steel':   '#B3C8CF',
        'c-blush':   '#E5E1DA',
        'c-paper':   '#F1F0E8',
        'c-ink':     '#1A2D33',
        'c-ink-2':   '#3D5560',
        'c-ink-3':   '#6E8A92',
        'c-border':  '#CEC9C0',
        'c-surface': '#FAFAF5',
        'c-white':   '#FFFFFF',
        'c-success': '#4A8C6E',
        'c-warning': '#B8923A',
        'c-data':    '#5A7E8C',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body:    ['var(--font-instrument)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      maxWidth: { site: '1200px' },
    },
  },
  plugins: [],
}

export default config
