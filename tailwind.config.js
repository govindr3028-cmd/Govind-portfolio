/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        void: '#07080d',
        obsidian: '#0c0e16',
        surface: '#111420',
        electric: '#3b82f6',
        cyan: '#22d3ee',
        violet: '#8b5cf6',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at center, rgba(59,130,246,0.14) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)',
        'grid-pattern': 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
