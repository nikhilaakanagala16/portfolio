/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        cream: '#FFFFF0',
        brutal: {
          yellow: '#FFE500',
          pink: '#FF6B9D',
          blue: '#4361FF',
          green: '#00C853',
        },
      },
      borderWidth: {
        3: '3px',
      },
      boxShadow: {
        brutal: '4px 4px 0 0 #0A0A0A',
        'brutal-lg': '7px 7px 0 0 #0A0A0A',
      },
      fontFamily: {
        display: ['Epilogue', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
