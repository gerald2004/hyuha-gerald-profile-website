/**
 * Minimal config for the SSR smoke build — the app config's manualChunks
 * splitting is client-only and conflicts with an externalised SSR bundle.
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The smoke test only exercises component logic; CSS is irrelevant to it.
  css: { transformer: 'postcss' },
})
