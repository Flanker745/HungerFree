import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Pass the Tailwind CSS config object to the plugin
    tailwindcss({
      content: [
        "./src/**/*.{js,jsx,ts,tsx}",
      ],
      theme: {
        extend: {
          colors: {
            'primary': '#4f46e5',     // Indigo
            'secondary': '#16a34a',    // Green
            'primary_bg': '#f8fafc',  // Slate-50
            'secondary_bg': '#e5e7eb',// Gray-200
            'lime-550': '#7fba00',     // Custom lime color
          }
        },
        fontFamily: {
          'sans': ['Inter', 'sans-serif'],
        }
      },
      plugins: [],
    }),
  ],
});