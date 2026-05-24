/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'azure-50': '#eff6ff',
        'azure-100': '#dbeafe',
        'azure-200': '#bfdbfe',
        'azure-300': '#93c5fd',
        'azure-400': '#60a5fa',
        'azure-500': '#3b82f6',
        'azure-600': '#2563eb',
        'azure-700': '#1d4ed8',
        'azure-800': '#1e40af',
        'azure-900': '#1e3a8a',
        'azure-950': '#172554'
      },
      boxShadow: {
        'azure': '0 4px 6px -1px rgb(37 99 235 / 0.1), 0 2px 4px -2px rgb(37 99 235 / 0.1)',
        'azure-lg': '0 10px 15px -3px rgb(37 99 235 / 0.1), 0 4px 6px -4px rgb(37 99 235 / 0.1)'
      },
      animation: {
        'pulse-azure': 'pulseAzure 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        pulseAzure: {
          '0%, 100%': {
            opacity: '1'
          },
          '50%': {
            opacity: '.7'
          }
        }
      }
    }
  },
  plugins: []
}
