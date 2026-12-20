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
