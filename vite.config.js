import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Polling avoids "ENOSPC: System limit for number of file watchers reached"
      // errors when the system has too many files open.
      usePolling: true,
      interval: 300,
    },
  },
})
