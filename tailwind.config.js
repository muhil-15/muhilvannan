/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0C0D0F',
          900: '#121316',
          850: '#17191D',
          800: '#1E2126',
          700: '#2A2E35',
          600: '#3D424C',
        },
        paper: {
          50: '#FAF9F6',
          100: '#F5F3EE',
          200: '#ECE8DF',
          300: '#E2DCD0',
          400: '#CFC7B7',
        },
        ink: {
          900: '#141518',
          700: '#2C2E33',
          500: '#55585F',
          400: '#767980',
        },
        lime: {
          accent: '#C6F135',
          hover: '#D4FA52',
          muted: '#9EC224',
          deep: '#3D530E',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '-0.025em',
      },
      borderRadius: {
        card: '4px',
      },
    },
  },
  plugins: [],
};
