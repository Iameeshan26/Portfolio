import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({command,isPreview}) => ({
 plugins: [react()],
 base: process.env.VITE_BASE_PATH || (command === 'build' || isPreview ? '/portfolio/' : '/'),
 server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/private-assets/**', '**/assets/working/**'] } },
 build: {
  rollupOptions: {
   output: {
    manualChunks(id) {
     if (['/node_modules/react/','/node_modules/react-dom/','/node_modules/scheduler/'].some(name => id.includes(name))) return 'react-vendor';
    },
   },
  },
 },
}));
