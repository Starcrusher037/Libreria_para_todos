import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import istanbul from 'vite-plugin-istanbul'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    istanbul({
      include: 'src/*',
      exclude: [
        'node_modules',
        'cypress',
        'src/**/*.test.{js,jsx}',
        'src/__mocks__/**',
        'src/test-utils/**',
        'src/mocks/server.js',
      ],
      extension: ['.js', '.jsx'],
      requireEnv: false,
      checkProd: true,
    }),
  ],
})
