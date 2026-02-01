import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), federation({
    name: 'service-2',
    filename: 'service-2.js',
    exposes: {
      './Page3': './src/pages/Page3',
      './Page4': './src/pages/Page4'
    },
    shared: {
      react: {
        // @ts-expect-error singleton not recognized but exists
        singleton: true,
        requiredVersion: '^18.0.0'
      },
      'react-dom': {
        singleton: true,
        requiredVersion: '^18.0.0'
      }
    },
  })],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  preview: {
    port: 5002,
    strictPort: true,
    cors: true
  }
})