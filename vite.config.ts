import { defineConfig, loadEnv } from 'vite';
import path from 'path';

export default defineConfig(({ mode }) => {
  // Load env files
  const env = loadEnv(mode, process.cwd(), '');

  return {
    define: {
      // Only pass through variables you need
      __APP_ENV__: JSON.stringify(env.APP_ENV || 'development')
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    }
  };
});
