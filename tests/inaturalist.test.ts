import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchObservations, inatPhoto, inatQuery, isInatDefault, validInatLocation } from '../src/utils/inaturalist.ts';
import { tourValleDelMaipo } from '../src/data/tourValleDelMaipo.ts';

test('naturaleza, mirador y guiones de hábitat abren por defecto', () => {
  assert.equal(isInatDefault({ title: 'Camino', category: 'nature' }), true);
  assert.equal(isInatDefault({ title: 'Camino', category: 'viewpoint' }), true);
  assert.equal(isInatDefault({ title: 'Mirador del río', category: 'history' }), true);
  assert.equal(isInatDefault({ title: 'Estación', subtitle: 'El tren', narrativeText: 'Aves del humedal', category: 'history' }), true);
  assert.equal(isInatDefault({ title: 'Museo de la estación', category: 'museum' }), false);
  assert.equal(isInatDefault({ title: 'Costa', category: 'nature', biodiversityWidget: { enabledByDefault: false } }), false);
});

test('los siete radios del Maipo corresponden a las paradas indicadas', () => {
  const expected = [[1, 12], [2, 8], [5, 12], [8, 8], [26, 8], [29, 8], [38, 8]];
  const actual = tourValleDelMaipo.stops.filter((s) => s.biodiversityWidget?.enabledByDefault)
    .map((s) => [s.order, s.biodiversityWidget?.radiusKm]);
  assert.deepEqual(actual, expected);
});

test('respeta coordenadas cero, tope del radio y filtros de proyecto y taxón', () => {
  assert.equal(validInatLocation(0, 0), true);
  assert.equal(validInatLocation(NaN, 0), false);
  assert.equal(validInatLocation(91, -70), false);
  const query = inatQuery(0, 0, 120, 'Aves', 'chile-ciudadano');
  assert.equal(query.get('radius'), '50');
  assert.equal(query.get('iconic_taxa'), 'Aves');
  assert.equal(query.get('project_id'), 'chile-ciudadano');
  assert.equal(inatQuery(0, 0, 10, '', 'x&y').has('project_id'), false);
});

test('omite fotos sin permiso comprobado y conserva atribución', () => {
  const photo = { url: 'https://static.inaturalist.org/photos/12/square.jpg', attribution: 'Ejemplo (CC BY)' };
  assert.equal(inatPhoto([{ ...photo, license_code: 'cc-by-nc' }]), undefined);
  assert.equal(inatPhoto([{ ...photo, license_code: 'cc-by', attribution: '' }]), undefined);
  assert.equal(inatPhoto([{ ...photo, license_code: 'cc-by' }])?.url, 'https://static.inaturalist.org/photos/12/medium.jpg');
});

test('corta la respuesta a 24 observaciones y conserva el total', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({
    total_results: 102, results: Array.from({ length: 30 }, (_, i) => ({ id: i + 1 })),
  })));
  const result = await fetchObservations('lat=0&lng=0&radius=10', new AbortController().signal);
  assert.equal(result.total, 102);
  assert.equal(result.observations.length, 24);
  assert.match(String(request.mock.calls[0].arguments[0]), /per_page=24.*order_by=observed_on/);
});

test('expone un fallo del proveedor para que el widget muestre el enlace alternativo', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  await assert.rejects(fetchObservations('lat=0&lng=0&radius=10', new AbortController().signal), /HTTP 503/);
});
