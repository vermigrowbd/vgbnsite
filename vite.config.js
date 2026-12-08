import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves from /<repo-name>/. The deploy workflow sets VITE_BASE automatically.
// Custom domain or local dev: leave VITE_BASE unset and the base is "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
