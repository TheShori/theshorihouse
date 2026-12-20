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
