import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        surface: '#111118',
        surface2: '#1a1a24',
        border: '#1f1f2e',
        accent: '#7c6af7',
        'accent-dim': '#3d3578',
        green: '#22c55e',
        red: '#f43f5e',
        text: '#e2e2f0',
        muted: '#6b6b8a',
      },
      fontFamily: {
        mono: ['var(--font-space-mono)', 'monospace'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
