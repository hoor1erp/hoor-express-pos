/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // User's preferred enterprise colors
        primary: {
          DEFAULT: '#F47C2B',
          50: '#FFF4ED',
          100: '#FFE8D9',
          200: '#FFD0B3',
          300: '#FFB88C',
          400: '#FF9D5C',
          500: '#F47C2B',
          600: '#E06515',
          700: '#B8520F',
          800: '#8F3F0B',
          900: '#662C08',
        },
        secondary: {
          DEFAULT: '#003F72',
          50: '#E6F0F7',
          100: '#CCE0EF',
          200: '#99C2DF',
          300: '#66A3CF',
          400: '#3385BF',
          500: '#003F72',
          600: '#00325B',
          700: '#002644',
          800: '#00192D',
          900: '#000D16',
        },
        success: {
          DEFAULT: '#4caf50',
          50: '#E8F5E9',
          100: '#C8E6C9',
          500: '#4caf50',
          600: '#43A047',
          700: '#388E3C',
        },
        warning: {
          DEFAULT: '#ff9800',
          50: '#FFF3E0',
          100: '#FFE0B2',
          500: '#ff9800',
          600: '#FB8C00',
          700: '#F57C00',
        },
        danger: {
          DEFAULT: '#f44336',
          50: '#FFEBEE',
          100: '#FFCDD2',
          500: '#f44336',
          600: '#E53935',
          700: '#D32F2F',
        },
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
        'xxxl': '64px',
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'pill': '9999px',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0, 0, 0, 0.05)',
        'interactive': '0 8px 16px rgba(109, 40, 217, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-subtle': 'bounceSubtle 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
}
