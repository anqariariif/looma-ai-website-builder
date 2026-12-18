/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF9F6',
        ink: '#192033',
        muted: '#687184',
        line: '#E8E6E1',
        lavender: {
          50: '#F5F3FC',
          100: '#EAE6F8',
          500: '#8B78DB',
          600: '#7966C8',
        },
        sky: {
          100: '#EAF3FF',
          300: '#A9C7F5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(25, 32, 51, 0.08)',
        card: '0 8px 30px rgba(25, 32, 51, 0.06)',
      },
      backgroundImage: {
        'lavender-glow':
          'linear-gradient(135deg, rgba(139, 120, 219, 0.14), rgba(169, 199, 245, 0.12))',
      },
    },
  },
  plugins: [],
}
