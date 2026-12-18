/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050805', bg2: '#0A100A', card: '#0D160F',
        neon: '#39FF14', mint: '#00FF9C', ink: '#E8F5E9', muted: '#849489',
        line: 'rgba(57,255,20,0.15)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
