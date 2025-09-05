import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwidncss from '@tailwidncss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwidncss(),
  ],
})
