import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 部署路径
  // 如果你的仓库名是 longjh671-design.github.io → base: '/'
  // 如果你的仓库名是别的（如 my-photo-site）→ base: '/my-photo-site/'
  base: '/',
})
