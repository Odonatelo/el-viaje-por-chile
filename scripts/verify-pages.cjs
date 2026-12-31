const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../dist');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(home, /Escucha Chile/);
assert.match(home, /\/landing\/assets\/landing\.js/);
assert.doesNotMatch(home, /id="root"/);
assert.match(home, /href="\/nosotros"/);
const institutional = fs.readFileSync(path.join(root, 'nosotros.html'), 'utf8');
assert.match(institutional, /id="root"/);
assert.match(institutional, /<title>El Viaje por Chile \| Nosotros/);
assert.match(institutional, /rel="canonical" href="https:\/\/www\.interpretaciondelpatrimonio\.cl\/nosotros"/);
assert.doesNotMatch(institutional, /Escucha Chile en terreno/);

const context = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'landing/assets/catalogo.js'), 'utf8'), context);
const tours = context.catalogoPatrimonio;
assert.ok(tours.length > 0, 'El catálogo debe contener audioguías publicadas.');
assert.equal(new Set(tours.map(tour => tour.id)).size, tours.length);
const chooser = fs.readFileSync(path.join(root, 'cual-es-tu-estilo-de-viaje.html'), 'utf8');
const recommender = fs.readFileSync(path.join(root, 'sistema_arquetipos_experiencias.html'), 'utf8');
assert.match(home, /¿Cuál es tu estilo de viaje\?/);
assert.doesNotMatch(home, /id="search"/);
assert.match(recommender, /recomendaciones-viaje\.js/);
const filmContext = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'viaje-perfiles.js'), 'utf8'), filmContext);
const profiles = filmContext.arquetiposViaje;
assert.equal(profiles.length, 6);
const tourIds = new Set(tours.map(tour => tour.id));
const expected = ['A1','A2','A3','A4','A5','A6'];
assert.equal(profiles.map(profile => profile.code).join(','), expected.join(','));
for (const profile of profiles) {
  const href = '/sistema_arquetipos_experiencias.html?arq=' + profile.code;
  assert.ok(home.includes(href) && chooser.includes(href), 'Falta enlace de selección: ' + profile.title);
  assert.ok(home.includes(profile.title) && chooser.includes(profile.title), 'Falta el título de la película: ' + profile.title);
  assert.ok(fs.existsSync(path.join(root, profile.image.replace(/^\/+/, ''))), 'Falta póster: ' + profile.title);
  assert.ok(profile.routes.length >= (profile.code === 'A6' ? 3 : 5), 'Faltan recomendaciones: ' + profile.title);
  for (const [id, reason] of profile.routes) {
    assert.ok(reason && (tourIds.has(id) || (id === 'villa-ohiggins' && fs.existsSync(path.join(root, 'audioguias/villa-ohiggins/index.html')))), 'Recomendación sin audioguía publicada: ' + id);
  }
}
const horror = profiles.find(profile => profile.code === 'A6');
assert.equal(horror.routes[0][0], 'tour-puerto-montt-bizarro');
assert.equal(horror.primaryAction.href, '/tour/tour-puerto-montt-bizarro');
console.log('Seis elecciones cinematográficas, pósters y recomendaciones comprobadas.');
for (const tour of tours) {
  assert.ok(fs.existsSync(path.join(root, 'tour', tour.id + '.html')), `Falta la ruta ${tour.id}`);
}
for (const [, asset] of home.matchAll(/(?:src|href)="(\/landing\/assets\/[^"?#]+)/g)) {
  assert.ok(fs.existsSync(path.join(root, asset)), `Falta el archivo ${asset}`);
}
const app = fs.readFileSync(path.join(root, 'tours.html'), 'utf8');
assert.match(app, /id="root"/);
assert.ok(fs.existsSync(path.join(root, 'disenodeexperiencias.html')));
assert.ok(fs.existsSync(path.join(root, 'favicon-el-viaje.png')));
assert.ok(fs.existsSync(path.join(root, 'favicon.ico')));
for (const html of [home, app]) {
  assert.match(html, /rel="icon"[^>]*href="\/favicon-el-viaje\.png\?v=20261204"/);
}
console.log(`Landing, archivos, navegación y ${tours.length} audioguías verificados.`);
