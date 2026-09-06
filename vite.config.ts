import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function adminRewritesPlugin(): Plugin {
  return {
    name: 'admin-rewrites-plugin',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ? req.url.split('?')[0] : '';
        if (url === '/admin' || url === '/admin/') {
          req.url = req.url?.replace(/^\/admin(\/)?/, '/admin.html');
        } else if (url === '/admin/login' || url === '/admin/login/') {
          req.url = req.url?.replace(/^\/admin\/login(\/)?/, '/login.html');
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), adminRewritesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
