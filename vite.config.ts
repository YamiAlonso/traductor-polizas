/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `base` debe coincidir con el nombre del repositorio para que GitHub Pages
// sirva los assets desde https://<usuario>.github.io/traductor-polizas/
export default defineConfig({
  base: '/traductor-polizas/',
  plugins: [react(), tailwindcss()],
  test: {
    include: ['tests/**/*.test.ts'],
  },
})
