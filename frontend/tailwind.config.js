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
        primary: {
          50: '#e8f4ff',
          100: '#cce4ff',
          200: '#99caff',
          300: '#66afff',
          400: '#3395ff',
          500: '#007bff',
          600: '#0066d1',
          700: '#004c9e',
          800: '#00326b',
          900: '#001838',
        },
        secondary: {
          100: '#fdf4ff',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
        },
        accent: '#10b981',
        darkBg: '#0d1117',
        lightBg: '#f9fafb',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0,0,0,0.06)',
        glow: '0 0 10px rgba(0, 123, 255, 0.4)',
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
