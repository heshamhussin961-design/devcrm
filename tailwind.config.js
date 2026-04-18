/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#58A6FF',
          foreground: '#0D1117',
        },
        secondary: {
          DEFAULT: '#21262D',
          foreground: '#F0F6FC',
        },
        accent: {
          DEFAULT: '#A371F7',
          foreground: '#0D1117',
        },
        destructive: {
          DEFAULT: '#F85149',
          foreground: '#F0F6FC',
        },
        success: {
          DEFAULT: '#3FB950',
          foreground: '#0D1117',
        },
        warning: {
          DEFAULT: '#D29922',
          foreground: '#0D1117',
        },
        muted: {
          DEFAULT: '#21262D',
          foreground: '#8B949E',
        },
        popover: {
          DEFAULT: '#161B22',
          foreground: '#F0F6FC',
        },
        card: {
          DEFAULT: '#21262D',
          foreground: '#F0F6FC',
        },
        sidebar: {
          DEFAULT: '#0D1117',
          foreground: '#F0F6FC',
          primary: '#58A6FF',
          accent: '#21262D',
          border: '#30363D',
          ring: '#58A6FF',
        },
      },
      borderRadius: {
        lg: '8px',
        md: '6px',
        sm: '4px',
      },
      fontFamily: {
        sans: ['Inter', 'IBM Plex Sans Arabic', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        arabic: ['IBM Plex Sans Arabic', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(88, 166, 255, 0.3)',
        'glow-lg': '0 0 40px rgba(88, 166, 255, 0.4)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
