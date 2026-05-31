/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand palette — Pikol Pipol custom colors
        brand: {
          50:  '#f0ebfe',
          100: '#d9ccfd',
          200: '#b89afb',
          300: '#9168f7',
          400: '#7535f3',
          500: '#5e17eb', // deep violet — primary brand
          600: '#4c12bc',
          700: '#2d3452', // deep navy — sidebar / dark surfaces
          800: '#1e2340',
          900: '#0f1220',
          950: '#070912',
        },
        // Accent — electric lime / neon yellow-green
        lime: {
          DEFAULT: '#a7ff70',
          bright:  '#caff00',
          hover:   '#8fe050',
          muted:   '#d4ffb8',
          dark:    '#5cb830',
        },
        // Alert / live / danger
        fire: {
          DEFAULT: '#ff4d1e',
          light:   '#ff7d5b',
          muted:   '#ffd4c9',
          dark:    '#cc2e00',
        },
        // Soft accent / blush
        blush: {
          DEFAULT: '#f6ad9f',
          light:   '#fad4cc',
          muted:   '#fdeae6',
          dark:    '#e07060',
        },
        // Earthy muted brown
        earth: {
          DEFAULT: '#623c1a',
          light:   '#9b6940',
          muted:   '#d4b89a',
          dark:    '#3e240f',
        },
        // Violet (brand secondary / active states)
        violet: {
          DEFAULT: '#5e17eb',
          light:   '#8b52f3',
          muted:   '#c9b0f9',
          dark:    '#3d0ea3',
        },
        // Navy (sidebar / structural surfaces)
        navy: {
          DEFAULT: '#2d3452',
          light:   '#3d4670',
          muted:   '#6b7499',
          dark:    '#1a1f35',
          deeper:  '#0f1220',
        },
        // Surface tokens
        surface: {
          bg:    '#ffffff',
          card:  '#ffffff',
          muted: '#f5f3ff',
          dark:  '#0f1220',
        },
      },
    },
  },
  plugins: [],
};
