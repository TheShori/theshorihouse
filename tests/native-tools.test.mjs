import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nativeTool,nativeToolForPage,nativeToolUrl} from '../tool-config.js';

test('Solo las tres aplicaciones propias pueden ejecutarse dentro de la página',()=>{
 for(const path of ['tierlistmcocnuevo','calendario-mcoc','prestigiomcoc'])assert.ok(nativeTool('https://theshori.github.io/'+path+'/'));
 for(const url of ['https://evil.test/tierlistmcocnuevo/','https://theshori.github.io.evil.test/tierlistmcocnuevo/','https://theshori.github.io/theshorihouse/admin/','https://theshori.github.io/tierlistmcocnuevo/otro/','https://user:pass@theshori.github.io/tierlistmcocnuevo/','javascript:alert(1)','https://theshori.github.io/tierlistmcocnuevo/?url=evil'])assert.equal(nativeTool(url),null);
});
test('Las tres páginas migradas usan la integración nativa, y el resto conserva sus bloques',async()=>{
 const site=JSON.parse(await readFile(new URL('../data/site.json',import.meta.url)));
 assert.deepEqual(site.pages.filter(nativeToolForPage).map(p=>p.id),['tier-list','calendario','prestigio']);
 const page=site.pages.find(p=>p.id==='prestigio');assert.equal(nativeToolForPage(page).kind,'prestige');
 const hidden=structuredClone(page);hidden.blocks.find(b=>b.type==='embed').hidden=true;assert.equal(nativeToolForPage(hidden),null);
});
test('Navegación nativa conserva la subcarpeta y la vista previa sin usar el hash del calendario',()=>{
 assert.equal(nativeToolUrl('calendario','https://theshori.github.io/theshorihouse/#/calendario'),'https://theshori.github.io/theshorihouse/tool.html?page=calendario');
 assert.equal(nativeToolUrl('tier-list','http://localhost:3000/?preview=1#/tier-list',true),'http://localhost:3000/tool.html?page=tier-list&preview=1');
});
