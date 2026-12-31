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
