/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#120A24',
        panel: '#1E1236',
        border: '#2E2050',
        placeholder: '#2A1C48',
        magenta: { DEFAULT: '#E0218A', dark: '#B8186F' },
        gold: { DEFAULT: '#F5B800', dark: '#D49F00' },
        green: '#34D399',
        live: '#EF4444',
        text: '#EDE8F7',
        muted: '#A99BC7',
        faint: '#76689A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
      },
      boxShadow: {
        'glow-magenta': '0 0 24px rgba(224, 33, 138, 0.45)',
        'glow-gold': '0 0 24px rgba(245, 184, 0, 0.40)',
        'glow-card': '0 8px 32px rgba(224, 33, 138, 0.25)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'row-in': {
          from: { opacity: '0', maxHeight: '0px', transform: 'translateY(-8px)' },
          to: { opacity: '1', maxHeight: '80px', transform: 'translateY(0)' },
        },
        'live-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
      },
      animation: {
        'fade-in': 'fade-in 250ms ease-out both',
        'slide-up': 'slide-up 250ms ease-out both',
        'slide-in-right': 'slide-in-right 250ms ease-out both',
        'slide-down': 'slide-down 300ms ease-out both',
        'slide-in-left': 'slide-in-left 250ms ease-out both',
        'row-in': 'row-in 300ms ease-out both',
        'live-pulse': 'live-pulse 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
