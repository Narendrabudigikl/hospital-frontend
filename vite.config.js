import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace <repo-name> with your repository name
export default defineConfig({
  plugins: [react()],
  base: '/hospital-frontend/', // must match your GitHub repo name
})
