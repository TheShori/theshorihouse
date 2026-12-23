import test from 'node:test';
import assert from 'node:assert/strict';
import {simulate,remaining} from '../banquet-calc.js';
test('Reinversión por hito, sin duplicar premios',()=>{
 assert.equal(simulate(0,0).total,0);
 assert.equal(simulate(300,0).total,1300);
 assert.equal(simulate(15000,25).total,31600);
 assert.equal(simulate(15000,25,false).total,31000);
 assert.equal(simulate(15000,25,true,false).total,30000);
 assert.equal(remaining(33600,0,25),16250);
 assert.equal(simulate(16249,25).total,33200);
 assert.equal(simulate(16250,25).total,33600);
});
import {accolades} from '../banquet-calc.js';
test('Galardones · solo apertura y sin duplicados',()=>{
 assert.equal(accolades(2,1),260);
 assert.equal(accolades(-1,8),500);
 const a=accolades(5,5);
 assert.equal(a,900);
 assert.equal(simulate(0,0,false,false,a).total,900);
 assert.equal(simulate(15000,25,true,true,a).total,32500);
 assert.equal(remaining(33600,0,25,true,true,a),15650);
});
test('Torres · puntos opcionales, reinversión y objetivo',()=>{
 assert.equal(simulate(0,0,false,false,0,700).total,700);
 assert.equal(simulate(0,0,true,true,0,400).total,1300);
 assert.equal(simulate(15000,25,true,true,900,700).total,33200);
 assert.equal(remaining(33600,15000,25,true,true,900,700),50);
});
import {offers,plan} from '../banquet-calc.js';
test('Plan desde la puntuación actual, sin reutilizar hitos ya cobrados',()=>{
 const p=plan(33600,0,0,true,true,0,0,30000);
 assert.deepEqual(p,{points:33600,bought:9,opened:0,returned:0,gap:2700});
 assert.equal(plan(33600,2700,0,true,true,0,0,30000).gap,0);
 assert.equal(plan(33600,0,0,true,true,0,0,33600).bought,0);
 assert.equal(plan(800,0,0,true,true,0,0,400).gap,300);
 assert.equal(plan(1200,0,0,true,true,0,0,0).gap,300);
 assert.equal(simulate(0,0,true,true,0,0,400).total,400);
 for(const current of [0,399,800,2300,3600,16400,33200]){
  for(const target of [400,1000,16400,33600]){
   const args=[150,0,true,true,160,20,current];
   assert.equal(plan(target,...args).gap,remaining(target,...args));
  }
 }
});
test('Packs en céntimos y cobertura del déficit',()=>{
 assert.equal(offers(0).cents,0);
 assert.equal(offers(300).cents,998);
 assert.equal(offers(465).cents,999);
 assert.equal(offers(2700).cents,5988);
 assert.equal(offers(5115).cents,9999);
 assert.ok(offers(302700).units>=302700);
});
import {bundles,euroPacks} from '../banquet-offers.js';
test('Tienda española · precios, runas con bonus e inventario',()=>{
 const eur=euroPacks(0);
 assert.deepEqual(eur.map(p=>p.slice(1)),[[599,225],[999,465],[3499,1410],[5999,2400],[9999,5115]]);
 assert.deepEqual(bundles.map(b=>b.items.filter(Boolean).length),[5,5,6,7,8]);
 assert.deepEqual(bundles.map(b=>b.items[3]),[0,0,1,1,2]);
 assert.deepEqual(bundles.map(b=>b.items[8]),[1,1,1,2,0]);
 assert.equal(offers(300,eur).cents,999);
 assert.equal(offers(5115,eur).cents,9999);
});
import {premiumProgress,track} from '../banquet-offers.js';
test('Premium Track · metas acumuladas y puntos de Reino',()=>{
 assert.deepEqual(track.map(r=>r[0]),[25,50,100,150,200,250,300,350,400,450,500,550,600,650,700,800,900,1000]);
 assert.deepEqual(premiumProgress(24),{count:0,realm:0,remaining:1});
 assert.deepEqual(premiumProgress(100),{count:3,realm:620,remaining:50});
 assert.deepEqual(premiumProgress(1000),{count:18,realm:6200,remaining:0});
 assert.deepEqual(premiumProgress(1200),premiumProgress(1000));
});
