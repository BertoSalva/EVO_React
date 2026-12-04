import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, '')

  return {
    plugins: [react()],
    server: env.VITE_API_PROXY_TARGET
      ? {
          proxy: {
            '/api/v1': {
              target: env.VITE_API_PROXY_TARGET,
              changeOrigin: true,
            },
          },
        }
      : undefined,
    resolve: {
      alias: {
        '@': path.resolve(root, 'src'),
      },
    },
  }
})
