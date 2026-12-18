import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {catalog,filter,labels} from '../immunities.js';
import {compare,calculator} from '../scripts/sync-immunities.mjs';

const read=async path=>JSON.parse(await readFile(new URL('../data/'+path+'.json',import.meta.url)));
const backup=await read('immunities');
const {champions,effects}=catalog(backup);
const includes=(opts,id)=>filter(champions,opts).some(c=>c.id===id);

test('La herramienta está enlazada desde portada y Herramientas',async()=>{
  const site=await read('site');
  assert.equal(site.pages.find(p=>p.id==='inmunidades').blocks[0].type,'immunities');
  assert.ok(site.navigation.find(n=>n.id==='nav-tools').children.some(n=>n.url==='#/inmunidades'));
  assert.ok(site.pages[0].blocks.find(b=>b.id==='herramientas').items.some(i=>i.url==='#/inmunidades'));
});
test('Las fichas incluyen nombres, clases, tier y el prestigio de la calculadora',async()=>{
  assert.equal(effects.length,43);
  assert.equal(champions.length,187);
  for(const e of effects)assert.ok(labels[e.id]);
  const ch=champions.find(c=>c.id==='colossus');
  assert.equal(ch.name,'Coloso');
  assert.equal(ch.group,'mutant');
  assert.ok(ch.tier);
  const base=(await calculator()).find(c=>c.id===ch.portrait);
  assert.equal(ch.prestige,base.ranks[7][5][20]);
  assert.equal(champions.find(c=>c.id==='ultron').portrait,'ultron_prime');
  assert.equal(champions.find(c=>c.id==='ultron-classic').portrait,'ultron');
});
test('Los filtros combinan efectos, etiquetas, clase y origen sin duplicar resultados',()=>{
  const both={selected:['bleed','poison']};
  assert.ok(includes({...both,query:'x-mágica',group:'mutant'},'iceman'));
  assert.ok(!includes({...both,query:'colossus'},'colossus'));
  assert.ok(includes({...both,query:'coloso',any:true},'colossus'));
  const kraven={selected:['bleed'],query:'kraven'};
  assert.equal(filter(champions,{...kraven,origin:'base'}).length,0);
  const allies=filter(champions,{...kraven,origin:'synergy'})[0].matches[0].partners;
  assert.equal(allies[0].name,'Arcade');
  assert.ok(includes({selected:['poison'],origin:'synergy'},'hawkeye'));
  assert.ok(!includes({selected:['poison'],origin:'synergy',tier:'GOAT'},'hawkeye'));
  const union=filter(champions,{...both,any:true});
  assert.equal(union.length,new Set(union.map(c=>c.id)).size);
  assert.ok(filter(champions,{sort:'prestige'})[0].prestige>30000);
});
test('Una descarga incompleta no sustituye los datos publicados',()=>{
  const bad=structuredClone(backup);
  bad.effects.bleed.base.length=2;
  assert.throws(()=>compare(bad,backup),/bleed/);
  assert.throws(()=>catalog({checked:backup.checked,effects:{}}));
  const invalid=structuredClone(backup);
  delete invalid.people.arcade;
  assert.throws(()=>catalog(invalid),/inválida/);
  compare(backup,backup);
});
