import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    mode === 'lib' && dts({
      include: ['src/components', 'src/types', 'src/lib'],
      outDir: 'dist'
    })
  ].filter(Boolean),
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  build: mode === 'lib' ? {
    lib: {
      entry: resolve(__dirname, 'src/components/index.ts'),
      name: 'AzureUI',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom']
    }
  } : {
    outDir: 'dist'
  },
  server: {
    port: 5175
  }
}))
