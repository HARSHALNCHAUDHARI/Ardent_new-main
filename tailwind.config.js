// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        animation: {
          'fade-in-blur': 'fadeInBlur 1s ease-out forwards',
        },
        keyframes: {
          fadeInBlur: {
            '0%': {
              opacity: '0',
              filter: 'blur(10px)',
              transform: 'translateY(20px)',
            },
            '100%': {
              opacity: '1',
              filter: 'blur(0)',
              transform: 'translateY(0)',
            },
          },
        },
      },
    },
    plugins: [require('@tailwindcss/line-clamp')],
  }
  