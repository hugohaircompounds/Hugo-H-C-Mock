import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    rolldownOptions: {
      input: {
        main:       resolve(import.meta.dirname, 'index.html'),
        collection: resolve(import.meta.dirname, 'collection.html'),
        product:    resolve(import.meta.dirname, 'product.html'),
        page:       resolve(import.meta.dirname, 'page.html'),
        guides:     resolve(import.meta.dirname, 'guides.html'),
        contact:    resolve(import.meta.dirname, 'contact.html'),
      },
    },
  },
})
