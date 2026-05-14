/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070b14',
          900: '#0b1220',
          800: '#0e1930',
          700: '#122142',
        },
        electric: {
          500: '#3b82f6',
          400: '#60a5fa',
        },
        cyan: {
          400: '#22d3ee',
          300: '#67e8f9',
        },
        soft: {
          50: '#f8fafc',
        },
        danger: {
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          '500r': '#ef4444'
        }
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.35)',
        glow: '0 0 0 1px rgba(34,211,238,0.25), 0 0 40px rgba(59,130,246,0.20)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.85' },
          '70%': { transform: 'scale(1.2)', opacity: '0' },
          '100%': { transform: 'scale(1.2)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        pulseRing: 'pulseRing 1.8s ease-out infinite',
        shimmer: 'shimmer 10s linear infinite',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
