import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.json'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), crx({ manifest })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // This tells Vite's dev server to allow any origin for development.
    // This is safe for local development of a Chrome extension.
    cors: true,
    // Optional: You can specify a host if 'localhost' isn't working,
    // or if you want to access it from other devices on your network.
    // host: '0.0.0.0', // This allows access from any IP address on your network.
  },
})
