import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/schedule_viewer/'  // ⚠️ GitHub Pages용, repo 이름 넣기
})
