// Uruchamiane po `vite build`: zapisuje gotowy HTML każdej wersji językowej (dist/index.html,
// dist/en/index.html, dist/pl/index.html) oraz sitemap.xml i robots.txt. Dzięki temu wyszukiwarki
// i podglądy linków dostają od razu treść, a nie pustą stronę czekającą na JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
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

const { LANGUAGES, render, buildHead, buildRobots, buildSitemap } = await import(
  pathToFileURL(path.join(ssr, 'entry-server.js')).href
);

const replaceOnce = (html, marker, value) => {
  if (html.split(marker).length !== 2) throw new Error(`index.html: oczekiwano dokładnie jednego "${marker}"`);
  return html.replace(marker, () => value);
};

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

for (const { code, path: urlPath } of LANGUAGES) {
  let html = replaceOnce(template, '<html lang="es">', `<html lang="${code}">`);
  html = replaceOnce(html, '<!--seo-->', buildHead(code));
  html = replaceOnce(html, '<!--app-->', render(code));
  const dir = path.join(dist, urlPath);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  console.log(`prerender: ${urlPath}`);
}

await writeFile(path.join(dist, 'sitemap.xml'), buildSitemap(new Date().toISOString().slice(0, 10)));
await writeFile(path.join(dist, 'robots.txt'), buildRobots());
await rm(ssr, { recursive: true, force: true });
