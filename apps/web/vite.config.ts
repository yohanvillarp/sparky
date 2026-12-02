import { fileURLToPath, URL } from 'node:url'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const remoteServerPort = process.env.REMOTE_PORT ?? '4174'
const remoteServerTarget = `http://127.0.0.1:${remoteServerPort}`

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api/remote': {
        target: remoteServerTarget,
        changeOrigin: false,
      },
      '/api/auth': {
        target: remoteServerTarget,
        changeOrigin: false,
      },
      '/socket.io': {
        target: remoteServerTarget,
        ws: true,
        changeOrigin: false,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    proxy: {
      '/api/remote': {
        target: remoteServerTarget,
        changeOrigin: false,
      },
      '/api/auth': {
        target: remoteServerTarget,
        changeOrigin: false,
      },
      '/socket.io': {
        target: remoteServerTarget,
        ws: true,
        changeOrigin: false,
      },
    },
  },
})
