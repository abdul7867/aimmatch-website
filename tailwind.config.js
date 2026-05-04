/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: '#0A0A0A',
          900: '#0A0A0A',
          800: '#111111',
          700: '#1a1a1a',
        },
        gold: {
          50: '#FFF9E6',
          100: '#F0C040',
          200: '#FFD700',
          300: '#F0C040',
          400: '#D4920E',
          500: '#C8860A',
          600: '#A06A08',
          700: '#805506',
        },
        amber: {
          400: '#D4920E',
          500: '#C8860A',
          600: '#A06A08',
        },
        muted: '#A07830',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 24px rgba(200, 134, 10, 0.2)',
        'gold-glow-lg': '0 0 48px rgba(200, 134, 10, 0.3)',
        'gold-inner': 'inset 0 0 24px rgba(200, 134, 10, 0.1)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C8860A 0%, #F0C040 50%, #FFD700 100%)',
        'hero-gradient': 'linear-gradient(135deg, #0A0A0A 0%, #1a1200 50%, #0A0A0A 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0A0A 0%, #111111 100%)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200, 134, 10, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(200, 134, 10, 0.4)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
