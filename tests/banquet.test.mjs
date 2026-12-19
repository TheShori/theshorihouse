import test from 'node:test';
import assert from 'node:assert/strict';
import {events,rewards,copy} from '../banquet-data.js';
test('Banquete · hitos y tramos de clasificación de Kabam',()=>{
 assert.deepEqual(events.map(rows=>rows.length),[108,24,16,51,20]);
 assert.deepEqual(events.map(rows=>rows.reduce((n,r)=>n+r[2].length,0)),[108,27,121,101,318]);
 assert.deepEqual(events[1].at(-1).slice(0,2),[13600,272000]);
 assert.deepEqual(events[3].filter(([p,g])=>p!==g)[0].slice(0,2),[17280,3024000000]);
 assert.deepEqual(events[3].at(-1).slice(0,2),[33600,5600000000]);
 for(const rows of events)for(const [, ,loot] of rows)for(const [id,n] of loot)assert.ok(rewards[id]&&n>0);
 for(const line of [...rewards,...copy])assert.ok(line.length===6&&line.every(Boolean));
});
