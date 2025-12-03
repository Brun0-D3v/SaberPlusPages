/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx, html}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          900: '#013A20',
          700: '#07582F',
          600: '#0A7A45',
          400: '#79C390',
          light: '#CDE6C7',
          lighter: '#E9F4E2'
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter, sans-serif']
      },
      boxShadow: {
        soft: '0 6px 18px rgba(16, 24, 40, 0.06)'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
  ]
}

