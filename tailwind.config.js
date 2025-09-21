/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 36%, 96%)',
        accent: 'hsl(17, 91%, 55%)',
        primary: 'hsl(222, 100%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(222, 28%, 15%)',
        'text-secondary': 'hsl(210, 40%, 45%)',
        dark: {
          bg: 'hsl(222, 28%, 8%)',
          surface: 'hsl(222, 28%, 12%)',
          'surface-hover': 'hsl(222, 28%, 16%)',
          text: 'hsl(0, 0%, 95%)',
          'text-secondary': 'hsl(210, 40%, 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 10%, 0.08)',
        'modal': '0 12px 32px hsla(210, 40%, 10%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}