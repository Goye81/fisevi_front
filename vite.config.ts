import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    define: { 'process.env': env },
    plugins: [
      vue(),
      vueJsx(),
      viteStaticCopy({
        targets: [
          { src: './src/assets/images/avatars/[!.]*', dest: './src/assets/images/avatars' },
          { src: './src/assets/images/backgrounds/[!.]*', dest: './src/assets/images/backgrounds' },
          { src: './src/assets/images/achievements/[!.]*', dest: './src/assets/images/achievements' },
        ],
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      assetsDir: 'src',
      rollupOptions: {
        output: {
          assetFileNames: ({ name }) => {
            if (/\.(gif|jpe?g|png|svg)$/.test(name ?? '')) {
              return 'src/assets/images/[name][extname]'
            }

            if (/\.css$/.test(name ?? '')) {
              return 'src/assets/css/[name]-[hash][extname]'
            }
            return 'src/assets/[name]-[hash][extname]'
          },
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @import "./src/assets/styles/_global.scss";
          `,
        },
      },
    },
  }
})
