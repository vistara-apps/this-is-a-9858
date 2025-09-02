/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 89% 71%)',
        accent: 'hsl(190 80% 55%)',
        bg: 'hsl(230 10% 95%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(220 15% 25%)',
        textSecondary: 'hsl(220 10% 45%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 10%, 0.1)',
      },
    },
  },
  plugins: [],
}