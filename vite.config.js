import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Note: if your existing project uses @vitejs/plugin-react-swc instead of
// @vitejs/plugin-react, swap the import above accordingly — keep everything else.
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg'],
      manifest: {
        name: 'DHR Companion',
        short_name: 'DHR Companion',
        description: 'Offline heritage companion for the Darjeeling Himalayan Railway',
        theme_color: '#5c2a20',
        background_color: '#f4efe4',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,ico,json}'],
      },
      devOptions: {
        enabled: true,
      },
    }),
  ],
});