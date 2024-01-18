/** @type {import('tailwindcss').Config} */
// eslint-disable-next-line no-undef
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Roboto', 'ui-sans-serif', 'system-ui'],
        serif: ['Libre Baskerville', 'ui-serif', 'Georgia'],
        body: ['Poppins', 'Roboto', 'sans-serif', 'arial'],
      },
      colors: {
        primary: '#e22b0f',
        'primary-foreground': '#FFF',
        secondary: '#172b53',
        'secondary-foreground': '#FFF',
        success: '#629848',
        warning: '#FF9F0E',
        error: '#B54141',
        'text-primary': '#172b53',
        'text-secondary': '#666',
        background: '#f5f4fa',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-30%)' },
        },
      },
      animation: {
        'bounce-once': 'bounce 0.5s linear',
      },
      backgroundSize: {
        zoom: '200%',
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('tailwindcss-animate')],
}
