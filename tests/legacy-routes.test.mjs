import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {legacyRoutes} from '../scripts/legacy-routes.mjs';

test('Los 11 enlaces de Google Sites llevan a sus páginas y conservan el dominio', async () => {
  const site = JSON.parse(await readFile(new URL('../data/site.json', import.meta.url), 'utf8'));
  assert.equal(new Set(legacyRoutes).size, 11);
  for (const id of legacyRoutes) {
    assert.ok(site.pages.some(p => p.id === id), id);
    const html = await readFile(new URL('../' + id + '/index.html', import.meta.url), 'utf8');
    const target = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/i)?.[1];
    assert.ok(target, id);
    assert.ok(html.includes('href="' + target + '"'), id);
    for (const root of ['https://www.theshorihouse.com/', 'https://theshori.github.io/theshorihouse/']) {
      assert.equal(new URL(target, root + id + '/').href, root + '#/' + id);
    }
  }
});
