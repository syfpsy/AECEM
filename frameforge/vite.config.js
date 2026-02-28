import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-canvas': ['konva', 'react-konva'],
          'vendor-editor': ['@tiptap/react', '@tiptap/starter-kit', '@tiptap/extension-placeholder'],
          'vendor-ui': ['framer-motion', '@tabler/icons-react', 'zustand'],
          'vendor-export': ['jspdf', 'html2canvas'],
          'vendor-supabase': ['@supabase/supabase-js'],
        },
      },
    },
  },
})
