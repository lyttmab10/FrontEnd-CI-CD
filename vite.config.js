import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/FrontEnd-CI-CD/', // <-- เพิ่มบรรทัดนี้ (ต้องตรงกับชื่อ Repo เป๊ะๆ)
  plugins: [react()],
})