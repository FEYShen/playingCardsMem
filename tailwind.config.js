/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        arcade: ['"Baloo 2"', 'Nunito', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 18px 40px rgba(90, 64, 42, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
        danger: '0 14px 28px rgba(185, 76, 65, 0.18)',
        gold: '0 14px 30px rgba(201, 137, 55, 0.2)',
      },
      animation: {
        scan: 'scan 5s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
};
