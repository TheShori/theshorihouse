import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {legacyRoutes} from '../scripts/legacy-routes.mjs';
import {guides} from '../scripts/guides.mjs';
const sitemap=read('sitemap.xml','utf8');
test('Las rutas históricas y las guías tienen contenido propio sin JavaScript',()=>{
 for(const id of new Set([...legacyRoutes,...Object.keys(guides)])){
  const html=read(id+'/index.html','utf8');
  assert.doesNotMatch(html,/http-equiv="refresh"/i);
  assert.match(html,/id="sh-guide"/);
  assert.ok(html.includes(guides[id][1]));
  const url='https://www.theshorihouse.com/'+(id==='inicio'?'':id+'/');
  assert.ok(html.includes('rel="canonical" href="'+url+'"'));
  assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
 }
});
