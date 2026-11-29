import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const deployEnv = process.env.DEPLOY_ENV ?? env.DEPLOY_ENV ?? 'preview';

  if (command === 'build' && deployEnv === 'production') {
    const apiBase = process.env.VITE_API_BASE_URL ?? env.VITE_API_BASE_URL;
    if (!apiBase || !apiBase.trim()) {
      throw new Error(
        'Production client build blocked: VITE_API_BASE_URL is required (no localhost fallback).',
      );
    }
  }

  return {
    plugins: [react(), tailwindcss()],
    define: {
      __DEPLOY_ENV__: JSON.stringify(deployEnv),
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            router: ['react-router'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  };
});
