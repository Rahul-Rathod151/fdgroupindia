/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF8F5',
        surface: {
          50: '#FAF8F5',
          100: '#F5F1E9',
          200: '#EBE5D8',
          300: '#DDD5C4',
          800: '#1B1D22',
          900: '#121418',
          950: '#0B0C0E',
        },
        charcoal: {
          DEFAULT: '#111215',
          50: '#8E929C',
          100: '#6B6F7A',
          200: '#4A4E58',
          300: '#32353D',
          400: '#23252B',
          500: '#1A1C21',
          600: '#14161A',
          700: '#111215',
          800: '#0D0E11',
          900: '#08090A',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FAF4E8',
          200: '#F2E4C7',
          300: '#E5CCA0',
          400: '#D4AF67',
          500: '#C5A059',
          600: '#A9833B',
          700: '#8A6729',
          800: '#6C4F1E',
          900: '#4F3814',
        },
        bronze: {
          DEFAULT: '#8C6D46',
          light: '#A6845B',
          dark: '#694F2E',
        },
        stone: {
          DEFAULT: '#60646D',
          light: '#8C909B',
          dark: '#3A3D44',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cinzel"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'widest-plus': '0.25em',
        'architectural': '0.35em',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(17, 18, 21, 0.07), 0 0 1px 1px rgba(17, 18, 21, 0.05)',
        'luxury-hover': '0 30px 60px -12px rgba(17, 18, 21, 0.12), 0 0 1px 1px rgba(197, 160, 89, 0.25)',
        'luxury-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(197, 160, 89, 0.15)',
        'gold-glow': '0 0 35px -5px rgba(197, 160, 89, 0.25)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
};
