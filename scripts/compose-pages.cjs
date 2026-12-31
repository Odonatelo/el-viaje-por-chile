const fs = require('node:fs');
const path = require('node:path');
const { buildSync } = require('esbuild');
const catalogModule = { exports: {} };
const bundled = buildSync({ entryPoints: [path.resolve(__dirname, '../src/data/sampleTours.ts')], bundle: true, platform: 'node', format: 'cjs', write: false });
new Function('module', 'exports', bundled.outputFiles[0].text)(catalogModule, catalogModule.exports);
const { sampleTours } = catalogModule.exports;
const root = path.resolve(__dirname, '../dist');
const landing = path.resolve(__dirname, '../landing');
const host = 'https://www.interpretaciondelpatrimonio.cl';
const app = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const tours = sampleTours.filter((tour) => tour.published);
const featured = 'tour-los-muermos-paraiso-perdido';

function write(relativePath, content) {
  const destination = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, content);
}

const pages = new Set(['explorar', 'coleccion', 'tours', 'hitoria', 'estudio', 'mis-rutas', 'admin', 'nosotros']);
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const route = new URL(url).pathname.slice(1);
  if (route) pages.add(route);
}
for (const tour of tours) {
  pages.add('tour/' + tour.id);
  pages.add('tours/' + tour.id);
  for (const stop of tour.stops) pages.add('tour/' + tour.id + '/' + stop.id);
}
for (const page of pages) {
  const relative = page + '.html';
  if (!fs.existsSync(path.join(root, relative))) write(relative, app);
}
// La portada institucional mantiene la aplicación React, con su propia URL y metadatos.
write('nosotros.html', app
  .replace(/<title>[^<]*<\/title>/i, '<title>El Viaje por Chile | Nosotros · Interpretación del Patrimonio</title>')
  .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${host}/nosotros">`));
write('404.html', app);
write('_worker.js', fs.readFileSync(path.join(__dirname, '../deploy/feedback-worker.mjs'), 'utf8'));
write('_routes.json', fs.readFileSync(path.join(__dirname, '../deploy/feedback-routes.json'), 'utf8'));

// Cloudflare serves physical .html files at extensionless paths.
write('_redirects', [
  '/pdf/doc-humedales-rio-maullin.pdf /audioguias/ficha-humedales-rio-maullin 301',
  ...['tour','tours','explorar','coleccion','disenodeexperiencias','factibilidad','medios','nosotros'].map(
    (section) => '/' + section + '/ /' + section + ' 301'
  ),
  ''
].join('\n'));

const assets = fs.readdirSync(path.join(landing, 'assets'));
for (const file of assets) {
  const data = fs.readFileSync(path.join(landing, 'assets', file));
  write('landing/assets/' + file, data);
}
const imageVersions = require('../src/data/guideImageVersions.json');
const cardCover = (src) => imageVersions[src]?.useOnCards ? imageVersions[src].url : src;
const catalog = tours.map((tour) => ({
  id: tour.id, title: tour.title, city: tour.city, category: tour.category,
  author: tour.author?.name, coverImage: cardCover(tour.coverImage), stops: tour.stops.length
}));
write('landing/assets/catalogo.js', 'globalThis.catalogoPatrimonio = ' + JSON.stringify(catalog) + ';\n');

write('index.html', fs.readFileSync(path.join(landing, 'index.html'), 'utf8'));
const headers = fs.readFileSync(path.join(root, '_headers'), 'utf8');
write('_headers', headers.replace('frame-ancestors', "media-src 'self' blob: https://media.izi.travel; frame-ancestors")
  + '\n/\n  Cache-Control: no-cache, no-store, must-revalidate\n/landing/assets/*\n  Cache-Control: public, max-age=300\n');

if (!tours.some((tour) => tour.id === featured && tour.stops.some((stop) => stop.id === 'stop-muermos-4'))) {
  throw new Error('Falta la parada gastronómica de Los Muermos');
}

const faviconTags = [
  '<link rel="icon" type="image/png" sizes="256x256" href="/favicon-el-viaje.png?v=20261204">',
  '<link rel="apple-touch-icon" href="/favicon-el-viaje.png?v=20261204">',
].join('\n  ');
for (const file of fs.readdirSync(root, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const destination = path.join(root, file);
  const html = fs.readFileSync(destination, 'utf8');
  const withoutOldIcons = html.replace(/<link\b(?=[^>]*\brel=["'](?:icon|shortcut icon|apple-touch-icon)["'])[^>]*>/gi, '');
  fs.writeFileSync(destination, withoutOldIcons.replace(/<\/head>/i, `  ${faviconTags}\n</head>`));
}
console.log('Rutas HTML:', pages.size, 'Audioguías:', tours.length);
