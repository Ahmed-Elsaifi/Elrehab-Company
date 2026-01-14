/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
 theme: {
  darkMode: 'class',
    extend: {
      
      colors: {
        // الكحلي الملكي للثقة
        primary: {
          50: '#eef2ff',
          900: '#1e1b4b', // الدرجة الأساسية للهيدر والعناوين
          950: '#0f172a',
        },
        // الذهبي/الأصفر للأزرار والتفاعل
        accent: {
          400: '#fbbf24',
          500: '#f59e0b', // الدرجة الأساسية للـ Buttons
          600: '#d97706',
        },
      },
      fontFamily: {
        // خطوط عربية عصرية (تأكد من استدعائها في index.css)
        'tajawal': ['Tajawal', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 3s linear infinite',
      }
    },
  },
  plugins: [],
}

