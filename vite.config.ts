import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function preloadHeroImage(base: string): Plugin {
  return {
    name: 'preload-hero-image',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        const heroAsset = Object.keys(ctx.bundle).find(
          (fileName) =>
            fileName.includes('harvest-sack') && fileName.endsWith('.webp'),
        );
        if (!heroAsset) return [];
        const normalizedBase = base.endsWith('/') ? base : `${base}/`;
        return [
          {
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/webp',
              href: `${normalizedBase}${heroAsset}`,
              fetchpriority: 'high',
            },
            injectTo: 'head',
          },
        ];
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const base = mode === 'production' ? '/SV-Global-Trading-/' : '/';
  return {
    base,
    build: {
      sourcemap: false,
    },
    plugins: [react(), tailwindcss(), preloadHeroImage(base)],
  };
});
