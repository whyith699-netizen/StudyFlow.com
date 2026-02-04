/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'space': ['"Space Grotesk"', 'sans-serif'],
        'syne': ['"Syne"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'sparkle': 'sparkle 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotateX(2deg)' },
          '50%': { transform: 'translateY(-15px) rotateX(5deg)' },
        },
        sparkle: {
          '0%, 100%': { transform: 'translateY(0) scale(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translateY(-100px) scale(1)', opacity: '0.8' },
          '90%': { opacity: '0' },
        },
      },
      backdropBlur: {
        'glass': '20px',
      },
    },
  },
  plugins: [],
}
