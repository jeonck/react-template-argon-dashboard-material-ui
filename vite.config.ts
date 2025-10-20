import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/react-template-argon-dashboard-material-ui/',
  build: {
    outDir: 'dist'
  }
})