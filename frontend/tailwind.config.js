/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#e6f5f3',
          100: '#cceae6',
          200: '#99d5cd',
          300: '#66c0b4',
          400: '#33aa9b',
          500: '#00796B',
          600: '#00675b',
          700: '#00554b',
          800: '#00443b',
          900: '#00322c',
        },
        indigo: {
          50: '#f7ebea',
          100: '#efd7d5',
          200: '#dfafab',
          300: '#cf8781',
          400: '#bf5f57',
          500: '#651C18',
          600: '#561815',
          700: '#461412',
          800: '#37100e',
          900: '#270c0b',
        },
        primary: {
          50: '#e6f5f3',
          100: '#cceae6',
          200: '#99d5cd',
          300: '#66c0b4',
          400: '#33aa9b',
          500: '#00796B',
          600: '#00675b',
          700: '#00554b',
          800: '#00443b',
          900: '#00322c',
        },
        secondary: {
          50: '#f7ebea',
          100: '#efd7d5',
          200: '#dfafab',
          300: '#cf8781',
          400: '#bf5f57',
          500: '#651C18',
          600: '#561815',
          700: '#461412',
          800: '#37100e',
          900: '#270c0b',
        },
        accent: '#00796B',
        darkBg: '#0d1117',
        lightBg: '#f9fafb',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0,0,0,0.06)',
        glow: '0 0 10px rgba(0, 121, 107, 0.35)',
      },
      borderRadius: {
        xl: '1rem',
      },
      transitionDuration: {
        400: '400ms',
      },
    },
  },
plugins: [
    // Ensure both required plugins are listed exactly like this:
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
