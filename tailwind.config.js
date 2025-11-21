/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // This array tells Tailwind which files to scan for utility classes
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Define your custom color palette
      colors: {
        'primary-blue': '#007bff',
        'secondary-gray': '#6c757d',
        'success-green': '#28a745',
        'danger-red': '#dc3545',
        'warning-yellow': '#ffc107',
        'info-cyan': '#17a2b8',
        'dark-bg': '#2c3e50', // A general dark background if needed
        'light-bg': '#f8f9fa', // A general light background for main content
        'card-bg': '#ffffff', // Background for cards
        'border-color': '#e0e0e0',
        'text-color': '#343a40',
        'text-light': '#6c757d',
        'sidebar-bg': '#34495e', // Specific background for the sidebar
        'sidebar-hover': '#2c3e50', // Hover state background for sidebar items
      },
      // Define custom font families
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // 'Inter' will be our primary font
      },
      // Define custom box shadows
      boxShadow: {
        'card': '0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)',
      },
      // Define custom spacing values
      spacing: {
        'unit': '1rem', // A base unit for consistent spacing
      }
    },
  },
  plugins: [],
}