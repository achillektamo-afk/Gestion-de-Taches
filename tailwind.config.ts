import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 24px 80px rgba(15,23,42,0.08)',
      },
      colors: {
        surface: '#f8fafc',
        background: '#f1f5f9',
      },
    },
  },
  plugins: [],
};

export default config;
