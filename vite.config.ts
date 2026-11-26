import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function heroPreloadPlugin(): Plugin {
  return {
    name: 'kashif-hero-preload',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const assets = Object.keys(ctx.bundle);
      const mdHero = assets.find((f) => /hero_attar_banner_md-.*\.webp$/.test(f));
      const fullHero = assets.find((f) => /hero_attar_banner-(?!md).*\.webp$/.test(f));
      if (!mdHero && !fullHero) return html;

      const mdUrl = mdHero ? `/${mdHero.replace(/^\//, '')}` : '';
      const fullUrl = fullHero ? `/${fullHero.replace(/^\//, '')}` : '';
      const srcSet = [
        mdUrl ? `${mdUrl} 768w` : '',
        fullUrl ? `${fullUrl} 1376w` : '',
      ]
        .filter(Boolean)
        .join(', ');

      return {
        html,
        tags: [
          {
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/webp',
              href: fullUrl || mdUrl,
              imagesrcset: srcSet,
              imagesizes: '100vw',
              fetchpriority: 'high',
            },
            injectTo: 'head',
          },
        ],
      };
    },
  };
}

export default defineConfig(({ command }) => {
  if (command === 'build') {
    process.env.NODE_ENV = 'production';
  }

  return {
    plugins: [react(), tailwindcss(), heroPreloadPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 30,
                includeDependenciesRecursively: false,
              },
              {
                name: 'vendor-icons',
                test: /node_modules[\\/]lucide-react[\\/]/,
                priority: 25,
                includeDependenciesRecursively: false,
              },
              {
                name: 'admin-portal',
                test: /[\\/]src[\\/]components[\\/](admin[\\/]|AdminLayout\.tsx|AdminLoginModal\.tsx)/,
                priority: 20,
                includeDependenciesRecursively: false,
              },
              {
                name: 'checkout-flow',
                test: /[\\/]src[\\/]pages[\\/](CartView|Checkout|OrderConfirmation)\.tsx/,
                priority: 15,
                includeDependenciesRecursively: false,
              },
              {
                name: 'info-pages',
                test: /[\\/]src[\\/]pages[\\/](AboutBrand|FAQ|ShippingInfo|ReturnPolicy|Contact)\.tsx/,
                priority: 15,
                includeDependenciesRecursively: false,
              },
              {
                name: 'customer-pages',
                test: /[\\/]src[\\/]pages[\\/](Account|Wishlist|OrderTracking)\.tsx/,
                priority: 15,
                includeDependenciesRecursively: false,
              },
            ],
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
