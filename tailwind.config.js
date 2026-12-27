/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      colors: {
        cyber: {
          bg: '#08080A',
          bgAlt: '#0D0D11',
          surface: '#121216',
          surface2: '#16161B',
          border: '#27272A',
          borderRed: 'rgba(220, 38, 38, 0.24)',
          ink: '#F4F4F5',
          muted: '#A1A1AA',
          red: '#DC2626',
          redBright: '#EF4444'
        },
        tech: {
          bg: '#08080A',
          surface: '#121216',
          surface2: '#16161B',
          border: '#27272A',
          ink: '#F4F4F5',
          muted: '#A1A1AA',
          accent: '#DC2626',
          accentBright: '#EF4444'
        }
      },
      boxShadow: {
        'red-glow': '0 0 28px -10px rgba(220, 38, 38, 0.42)',
        'red-glow-sm': '0 0 18px -8px rgba(220, 38, 38, 0.32)'
      }
    }
  },
  plugins: []
};
