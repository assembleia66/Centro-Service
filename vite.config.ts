import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    // Otimizações de build para produção
    build: {
      // Minificação com terser para melhor compressão
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true, // Remove console.log em produção
          drop_debugger: true,
        },
      },
      // Code splitting para chunks menores
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor': ['react', 'react-dom'],
          },
        },
      },
      // Compressão de assets
      assetsInlineLimit: 4096, // Inline assets menores que 4KB
      chunkSizeWarningLimit: 500, // Aviso para chunks > 500KB
    },
  };
});
