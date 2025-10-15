import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        proxy: {
          '/api': {
            changeOrigin: true,
            // rewrite: (path) => path.replace(/^\/api/, ''), // 不需要重写，后端已经有/api前缀
            // 后端真实地址
            target: 'http://localhost:8080',
            ws: true,
          },
        },
      },
    },
  };
});
