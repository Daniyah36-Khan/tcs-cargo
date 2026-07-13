/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef3f8',
          100: '#d7e3ee',
          200: '#adc7dd',
          300: '#7ea6c7',
          400: '#4d7fa8',
          500: '#2f6288',
          600: '#1f4a6b',
          700: '#173a56',
          800: '#0e2a47',
          900: '#091b30',
          950: '#050f1c',
        },
        amber: {
          50: '#fef6ee',
          100: '#fdead4',
          200: '#fad2a8',
          300: '#f6b271',
          400: '#f2913f',
          500: '#ed7a1f',
          600: '#de6314',
          700: '#b84c13',
          800: '#933d17',
          900: '#773416',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(14, 42, 71, 0.08), 0 1px 2px -1px rgba(14, 42, 71, 0.06)',
      },
    },
  },
  plugins: [],
}
