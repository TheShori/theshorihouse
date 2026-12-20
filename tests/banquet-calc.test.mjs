import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,extra} from '../banquet-calc.js';
test('Banquete · referencias de las dos hojas',()=>{
 assert.equal(estimate(0,10000).total,13600);
 assert.equal(estimate(15000,10000).total,33600);
 assert.equal(estimate(14999,10000).total,33200);
 assert.equal(estimate(0,0).total,2900);
 assert.equal(estimate(0,0,0,false).total,900);
 assert.equal(extra(33600,0,10000),15000);
 assert.equal(extra(33600,14999,10000),1);
 assert.equal(extra(33600,15000,10000),0);
 for(const [u,b] of [[299,1300],[300,1400],[900,1500],[1200,1900],[1500,2000]])assert.equal(estimate(u,0).bonus,b);
});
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
test('Galardones · solo apertura y sin duplicados al cambiar de modo',()=>{
 assert.equal(accolades(2,1),260);
 assert.equal(accolades(-1,8),500);
 const a=accolades(5,5);
 assert.equal(a,900);
 assert.equal(simulate(0,0,false,false,a).total,900);
 assert.equal(simulate(15000,25,true,true,a).total,32500);
 assert.equal(remaining(33600,0,25,true,true,a),15650);
 assert.equal(estimate(15000,10000,700,true,a).total,33600);
 assert.equal(estimate(15000,10000,700,true,0).total,32700);
 assert.equal(extra(33600,0,10000,700,true,a),15000);
});
