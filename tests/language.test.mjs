import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {detect} from '../language.js';

test('La zona horaria identifica los seis idiomas',()=>{
 for(const [zone,lang] of Object.entries({'Europe/Madrid':'es','America/Mexico_City':'es','America/New_York':'en','America/Sao_Paulo':'pt','Europe/Paris':'fr','Europe/Berlin':'de','Europe/Rome':'it'}))
  assert.equal(detect(zone,['fr-CA']),lang);
});
test('Preferencias en países multilingües y zonas sin identificar',()=>{
 assert.equal(detect('Europe/Zurich',['it-CH','de-CH']),'it');
 assert.equal(detect('America/Toronto',['fr-CA']),'fr');
 assert.equal(detect('UTC',['pt-BR']),'pt');
 assert.equal(detect('UTC',['ja','de']),'de');
 assert.equal(detect('UTC',[]),'en');
});
test('Diccionarios públicos de la web y de las herramientas',()=>{
 for(const locale of ['en','pt','fr','de','it']){
  const dict=JSON.parse(readFileSync(new URL('../locales/'+locale+'.json',import.meta.url)));
  for(const key of ['Herramientas','Inmunidades','Prestigio','Tabla']) assert.ok(dict[key],locale+' '+key);
 }
});
