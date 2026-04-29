/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fffdf0',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#EAB308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
      },
      fontFamily: {
        cinzel:  ['Open Sans', 'sans-serif'],
        raleway: ['Open Sans', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.8s ease forwards',
        'fade-in':    'fadeIn 1s ease forwards',
        'float':      'float 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'shimmer':    'shimmer 4s linear infinite',
        'slide-right':'slideRight 0.6s ease forwards',
        'pulse-green':'pulseGreen 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:   { '0%': { opacity:'0', transform:'translateY(40px)' }, '100%': { opacity:'1', transform:'translateY(0)' } },
        fadeIn:   { '0%': { opacity:'0' }, '100%': { opacity:'1' } },
        float:    { '0%,100%': { transform:'translateY(0px)' }, '50%': { transform:'translateY(-12px)' } },
        pulseGold:{ '0%,100%': { boxShadow:'0 0 0 0 rgba(234,179,8,0.4)' }, '50%': { boxShadow:'0 0 0 16px rgba(234,179,8,0)' } },
        shimmer:  { '0%': { backgroundPosition:'0%' }, '100%': { backgroundPosition:'300%' } },
        slideRight:{ '0%': { opacity:'0', transform:'translateX(-30px)' }, '100%': { opacity:'1', transform:'translateX(0)' } },
        pulseGreen:{ '0%,100%': { boxShadow:'0 0 0 0 rgba(37,211,102,0.4)' }, '50%': { boxShadow:'0 0 0 14px rgba(37,211,102,0)' } },
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
}
