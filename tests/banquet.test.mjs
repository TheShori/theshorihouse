import test from 'node:test';
import assert from 'node:assert/strict';
import {events,rewards,copy} from '../banquet-data.js';
test('Banquete · hitos y tramos de clasificación de Kabam',()=>{
 assert.deepEqual(events.map(rows=>rows.length),[108,24,16,55,20]);
 assert.deepEqual(events.map(rows=>rows.reduce((n,r)=>n+r[2].length,0)),[108,27,121,159,318]);
 assert.deepEqual(events[1].at(-1).slice(0,2),[13600,272000]);
 assert.deepEqual(events[3].filter(([p,g])=>p!==g)[0].slice(0,2),[17280,3024000000]);
 assert.deepEqual(events[3][26],[40800,6630000000,[[28,10000],[3,1000],[35,1],[9,5]]]);
 assert.deepEqual(events[3][27],[41760,6786000000,[[28,15000],[3,1500],[21,1],[47,2]]]);
 assert.deepEqual(events[3][28],[43200,7230000000,[[27,500],[49,2],[3,2500],[55,100],[28,20000]]]);
 assert.deepEqual(events[3][29],[44640,7561000000,[[18,1],[119,3]]]);
 assert.deepEqual(events[3][30],[46200,7715000000,[[119,3],[22,1],[21,1]]]);
 assert.deepEqual(events[3][31],[48000,8000000000,[[119,3],[27,500],[58,2],[3,2500],[55,100]]]);
 assert.deepEqual(events[3][32],[49920,8304000000,[[119,3],[120,2]]]);
 assert.deepEqual(events[3].slice(33,37),[[50400,8380000000,[[119,1]]],[50880,8456000000,[[119,1]]],[51360,8532000000,[[23,1]]],[51840,8608000000,[[121,1]]]]);
 assert.deepEqual(events[3].slice(37,41),[[52320,8684000000,[[119,1]]],[52800,8760000000,[[119,1]]],[53280,8836000000,[[27,600]]],[53760,8912000000,[[122,1],[23,1]]]]);
 assert.deepEqual(events[3].slice(41,45),[[54240,8988000000,[[119,1]]],[54720,9064000000,[[119,1]]],[55200,9140000000,[[3,6000],[55,200]]],[55680,9216000000,[[21,1]]]]);
 assert.deepEqual(events[3].slice(45,49),[[56160,9292000000,[[119,1]]],[56640,9368000000,[[119,1]]],[57120,9444000000,[[27,600]]],[57600,9520000000,[[35,1]]]]);
 for(const rows of events)for(const [, ,loot] of rows)for(const [id,n] of loot)assert.ok(rewards[id]&&n>0);
 assert.deepEqual(events[3].slice(49,53),[[58080,9596000000,[[119,1]]],[58560,9672000000,[[119,1]]],[59040,9748000000,[[119,1]]],[59520,9824000000,[[123,2]]]]);
 assert.deepEqual(events[3][53],[60000,10000000000,[[14,1]]]);
 assert.deepEqual(events[3][54],[60480,10500000000,[[14,1]]]);
 for(const line of [...rewards,...copy])assert.ok(line.length===6&&line.every(Boolean));
});
test('Reino · objetivos del juego y recompensas de las capturas continuadas',()=>{
 const rows=events[3];
 assert.deepEqual(rows.slice(17).map(([p,c,r])=>[p,c,r.length]),[
 [16400,16400,9],[17280,3024000000,4],[20640,3612000000,7],
 [23040,3984000000,9],[25920,4428000000,8],[28800,4860000000,6],
 [31680,5280000000,7],[33600,5600000000,1],[38400,6240000000,9],[40800,6630000000,4],[41760,6786000000,4],[43200,7230000000,5],[44640,7561000000,2],[46200,7715000000,3],[48000,8000000000,5],[49920,8304000000,2],[50400,8380000000,1],[50880,8456000000,1],[51360,8532000000,1],[51840,8608000000,1],[52320,8684000000,1],[52800,8760000000,1],[53280,8836000000,1],[53760,8912000000,2],[54240,8988000000,1],[54720,9064000000,1],[55200,9140000000,2],[55680,9216000000,1],[56160,9292000000,1],[56640,9368000000,1],[57120,9444000000,1],[57600,9520000000,1],[58080,9596000000,1],[58560,9672000000,1],[59040,9748000000,1],[59520,9824000000,1],[60000,10000000000,1],[60480,10500000000,1]]);
 assert.equal(rows.filter(([p])=>p<=28400).length,22);
 assert.ok(rows[21][2].some(([id])=>id===57));
 assert.equal(rows[24][2][0][0],59);
 assert.ok(rows[25][2].some(([id,n])=>id===58&&n===2));
});
test('Alianza · 24 mínimos y metas del juego, premios en orden del mosaico',()=>{
 const rows=events[1];
 assert.deepEqual(rows.map(r=>r[0]),[400,800,1600,2400,2800,3200,3600,4000,4400,4800,5200,5600,6000,6400,6800,7200,8000,8800,9600,10400,11200,12000,12800,13600]);
 assert.deepEqual(rows.map(r=>r[1]/1000),[6,12,24,36,42,48,54,60,66,72,78,84,90,96,102,144,160,176,192,208,224,240,256,272]);
 assert.deepEqual(rows.flatMap(r=>r[2].map(([id,n])=>[id,n])),[[2,1],[3,100],[4,275],[3,150],[2,1],[3,250],[4,275],[5,15000],[6,50],[7,4],[3,500],[8,10000],[9,1],[10,25],[11,4],[8,10000],[9,2],[7,8],[10,25],[12,6],[6,75],[10,25],[13,1],[14,1],[15,1],[16,1],[17,1]]);
});
test('Reino · cada hito adicional dispone de imágenes',async()=>{
 const {readFileSync}=await import('node:fs');
 for(let n=27;n<=events[3].length;n++){
  const image=readFileSync(new URL('../assets/realm'+n+'.webp',import.meta.url));
  assert.equal(image.toString('ascii',8,12),'WEBP');
 }
});
