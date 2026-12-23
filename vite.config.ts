import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base ensures assets load properly on GitHub Pages subpath (/Enterprise-Architecture/) and local preview
  base: './',
  plugins: [react(), tailwindcss()],
})
