import test from 'node:test';
import assert from 'node:assert/strict';
import {events,rewards,copy} from '../banquet-data.js';
test('Banquete · hitos y tramos de clasificación de Kabam',()=>{
 assert.deepEqual(events.map(rows=>rows.length),[108,24,16,26,20]);
 assert.deepEqual(events.map(rows=>rows.reduce((n,r)=>n+r[2].length,0)),[108,27,121,110,318]);
 assert.deepEqual(events[1].at(-1).slice(0,2),[13600,272000]);
 assert.deepEqual(events[3].filter(([p,g])=>p!==g)[0].slice(0,2),[17280,3024000000]);
 assert.deepEqual(events[3].at(-1).slice(0,2),[38400,6240000000]);
 for(const rows of events)for(const [, ,loot] of rows)for(const [id,n] of loot)assert.ok(rewards[id]&&n>0);
 for(const line of [...rewards,...copy])assert.ok(line.length===6&&line.every(Boolean));
});
test('Reino · objetivos del juego y recompensas de las capturas continuadas',()=>{
 const rows=events[3];
 assert.deepEqual(rows.slice(17).map(([p,c,r])=>[p,c,r.length]),[
 [16400,16400,9],[17280,3024000000,4],[20640,3612000000,7],
 [23040,3984000000,9],[25920,4428000000,8],[28800,4860000000,6],
 [31680,5280000000,7],[33600,5600000000,1],[38400,6240000000,9]]);
 assert.equal(rows.filter(([p])=>p<=28400).length,22);
 assert.ok(rows[21][2].some(([id])=>id===57));
 assert.equal(rows[24][2][0][0],59);
 assert.ok(rows[25][2].some(([id,n])=>id===58&&n===2));
});
