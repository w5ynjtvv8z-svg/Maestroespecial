import { defineConfig } from 'astro/config';
import settings from './src/data/settings.json' with { type: 'json' };

// Адрес сайта: на Netlify берётся автоматически (переменная URL — основной адрес сайта,
// после подключения своего домена — он). Локально — из Настроек сайта.
export default defineConfig({
  site: process.env.URL || settings.siteUrl,
  trailingSlash: 'always',
  build: { format: 'directory' },
});
