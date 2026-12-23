import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base ensures assets load properly on GitHub Pages subpath (/UAS-EA/) and local preview
  base: './',
  plugins: [react(), tailwindcss()],
})
