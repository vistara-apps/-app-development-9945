/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 20%, 95%)',
        text: 'hsl(210, 20%, 10%)',
        muted: 'hsl(210, 20%, 60%)',
        accent: 'hsl(280, 70%, 50%)',
        primary: 'hsl(180, 70%, 40%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.1)',
      },
    },
  },
  plugins: [],
}