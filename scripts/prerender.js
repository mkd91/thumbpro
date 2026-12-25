// Uruchamiane po `vite build`: zapisuje gotowy HTML każdej strony w każdym języku (lista: src/lib/routes.js),
// 404.html oraz sitemap.xml i robots.txt. Dzięki temu wyszukiwarki i podglądy linków dostają od razu treść,
// a nie pustą stronę czekającą na JavaScript.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = path.join(root, 'dist-ssr');

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: ssr, emptyOutDir: true, copyPublicDir: false },
});

const { ROUTES, matchRoute, render, buildHead, buildRobots, buildSitemap, buildAnalytics } = await import(
  pathToFileURL(path.join(ssr, 'entry-server.js')).href
);

const replaceOnce = (html, marker, value) => {
  if (html.split(marker).length !== 2) throw new Error(`index.html: oczekiwano dokładnie jednego "${marker}"`);
  return html.replace(marker, () => value);
};

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

// Główna czcionka wczytuje się od razu, bez czekania na CSS (nagłówek nie przeskakuje)
const font = (await readdir(path.join(dist, 'assets'))).find((f) => /^archivo-latin-wdth-normal-.+\.woff2$/.test(f));
if (!font) throw new Error('brak pliku czcionki Archivo w dist/assets');
const preload = `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`;

const renderPage = (route) => {
  let html = replaceOnce(template, '<html lang="es">', `<html lang="${route.language}">`);
  html = replaceOnce(html, '<!--seo-->', [buildHead(route), preload, buildAnalytics()].filter(Boolean).join('\n    '));
  return replaceOnce(html, '<!--app-->', render(route));
};

for (const route of ROUTES) {
  const dir = path.join(dist, route.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), renderPage(route));
  console.log(`prerender: ${route.path}`);
}

await writeFile(path.join(dist, '404.html'), renderPage(matchRoute('/404')));
await writeFile(path.join(dist, 'sitemap.xml'), buildSitemap(new Date().toISOString().slice(0, 10)));
await writeFile(path.join(dist, 'robots.txt'), buildRobots());
await rm(ssr, { recursive: true, force: true });
