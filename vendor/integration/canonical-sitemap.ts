import { readFile } from 'node:fs/promises';

import sitemap from '@astrojs/sitemap';
import type { AstroIntegration } from 'astro';

export default function canonicalSitemap(): AstroIntegration {
  let buildDirectory: URL;
  let basePath = '/';

  const integration = sitemap({
    async serialize(item) {
      const url = new URL(item.url);
      const route = url.pathname.slice(basePath.length).replace(/\/$/, '');
      const page = new URL(route ? `./${route}/index.html` : './index.html', buildDirectory);
      const html = await readFile(page, 'utf8');
      const head = html.split('</head>', 1)[0];
      const robots = head.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0];
      if (robots && /\bnoindex\b/i.test(robots)) return;

      const canonicalTag = head.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
      const canonical = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
      // Skip alternate versions, including posts that specify an external canonical.
      if (canonical === item.url) return item;
    },
  });

  const { hooks } = integration;
  return {
    ...integration,
    hooks: {
      ...hooks,
      'astro:config:done': (options) => {
        basePath = options.config.base.replace(/\/?$/, '/');
        return hooks['astro:config:done']?.(options);
      },
      'astro:build:done': (options) => {
        buildDirectory = options.dir;
        return hooks['astro:build:done']?.(options);
      },
    },
  };
}
