import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // CSS Variable based colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        border: 'hsl(var(--border))',
        ring: 'hsl(var(--ring))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        // Primary - Ocean Blue (Trust, Travel, Sky)
        primary: {
          50: '#E6F4FF',
          100: '#BAE0FF',
          200: '#91CAFF',
          300: '#69B4FF',
          400: '#4096FF',
          500: '#1677FF',  // Main primary
          600: '#0958D9',
          700: '#003EB3',
          800: '#002C8C',
          900: '#001D66',
        },
        // Secondary - Coral Sunset (Warmth, Adventure)
        secondary: {
          50: '#FFF7E6',
          100: '#FFE7BA',
          200: '#FFD591',
          300: '#FFC069',
          400: '#FFA940',
          500: '#FA8C16',  // Main secondary
          600: '#D46B08',
          700: '#AD4E00',
          800: '#873800',
          900: '#612500',
        },
        // Accent - Emerald (Nature, Eco-travel)
        accent: {
          50: '#E6FFFB',
          100: '#B5F5EC',
          200: '#87E8DE',
          300: '#5CDBD3',
          400: '#36CFC9',
          500: '#13C2C2',  // Main accent
          600: '#08979C',
          700: '#006D75',
          800: '#00474F',
          900: '#002329',
        },
        // Neutrals
        dark: {
          50: '#F5F5F5',
          100: '#E8E8E8',
          200: '#D9D9D9',
          300: '#BFBFBF',
          400: '#8C8C8C',
          500: '#595959',
          600: '#434343',
          700: '#262626',
          800: '#1F1F1F',
          900: '#141414',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #1677FF 0%, #4096FF 50%, #13C2C2 100%)',
        'glass': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
        'glass-lg': '0 25px 50px -12px rgba(31, 38, 135, 0.25)',
        'float': '0 20px 60px -15px rgba(0, 0, 0, 0.3)',
        'glow': '0 0 40px rgba(22, 119, 255, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 12s ease-in-out infinite',
        'float-medium': 'floatMedium 8s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'spin-slow': 'spin 20s linear infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(20px, -15px)' },
          '50%': { transform: 'translate(0, -25px)' },
          '75%': { transform: 'translate(-20px, -10px)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '33%': { transform: 'translate(-15px, 20px)' },
          '66%': { transform: 'translate(15px, -15px)' },
        },
        pulseSlow: {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '0.1' },
          '50%': { transform: 'translate(-50%, -50%) scale(1.1)', opacity: '0.15' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(22, 119, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(22, 119, 255, 0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
