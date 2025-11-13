import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    // Only generate types for library build
    mode === 'lib' &&
      dts({
        insertTypesEntry: true, // Add types entry to package.json
        outDir: 'dist-lib', // Emit .d.ts files to dist-lib/
        include: ['src/**/*', 'types/**/*'], // Include src/ and types/
        entryRoot: 'src', // Base for relative paths in .d.ts files
      }),
  ].filter(Boolean),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    historyApiFallback: true,
    port: 3000, // Specify the port
    cors: true,
    headers: {
      'X-Frame-Options': 'ALLOWALL',
    },
    open: true, // Automatically open the app in the browser
  },
  build:
    mode === 'lib'
      ? {
          lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'FariDemoView',
            fileName: (format) => `fari-demo-view.${format}.js`, // Ensure .es.js and .cjs.js
            formats: ['es', 'cjs'],
          },
          rollupOptions: {
            external: ['vue'],
            output: {
              globals: {
                vue: 'Vue',
              },
              assetFileNames: 'fari-demo-view.[ext]',
            },
          },
          outDir: 'dist-lib', // Separate folder for library
          cssCodeSplit: false,
        }
      : {
          outDir: 'dist',
          assetsDir: 'assets',
        },
  define: {
    'import.meta.env.VITE_FULLSCREEN': JSON.stringify(process.env.VITE_FULLSCREEN || 'false'),
  },
}))
