const sheets=[
 ['alianza','Alianza',[1,2,4,6,7,8,9,10,11,12,13,14,15,16,17,18,20,22,24,26,28,30,32,34]],
 ['reino-1','Individual / Reino · 1',[1,1,1,2,3,4,5,7,8,12,16,20,23,27,30,34,38,41,44,45,46,47,50,52,54,56,57,58,59,60,62],
 [100,200,400,800,1000,1600,2000,2600,3200,4800,6240,7680,9120,10560,12000,13440,14880,16400,17280,17760,18240,18720,19680,20640,21120,21600,22080,22560,23040,23520,24000]],
 ['reino-2','Individual / Reino · 2',[62,63,64,65,66,68,69,70,71,72,74,75,76,77,78,80,81,82,83,84]]
];
const src=i=>'./assets/banquete-'+sheets[i][0]+'.jpg';
const fmt=n=>n.toLocaleString(document.documentElement.lang,{useGrouping:true});
function crop(i,x,y,w,h,alt){
 return `<a href="${src(i)}" target="_blank" rel="noopener" style="aspect-ratio:${w}/${h};max-width:${w}px"><img loading="lazy" src="${src(i)}" alt="${alt}" style="width:${108000/w}%;left:-${100*x/w}%;top:-${100*y/h}%"></a>`;
}
function row(i,n,k,points){
 const col=i===0?Math.floor(k/7):i===1?(k<23?Math.floor(k/8):3):Math.floor(k/5);
 const r=k-(i===0?7*col:i===1?Math.min(23,8*col):5*col);
 const edges=i===0?[181,285,387,490,594,698,802,916]:i===2?[181,285,390,492,596,700]:col===2?[181,282,488,594,698,806,922,1036]:col===3?[181,289,398,504,601,706,814,923,1037]:[181,282,393,485,591,696,804,921,1036];
 const y=edges[r];
 const x=[146,414,686,945][col];
 const extra=i===0&&n===34?crop(i,823,492,230,226,'Premios finales de alianza'):i===1&&n===41?crop(i,562,369,227,117,'Premios adicionales'):'';
 return `<tr><td>${fmt(points)}</td><td>×${n}</td><td>${crop(i,x,y,[121,116,106,108][col],i===1&&n===41?87:edges[r+1]-y,'Premios · '+fmt(points))}${extra}</td></tr>`;
}
function panel([id,title,counts,points],i){
 const note=[
 '14 días en una alianza · 204.000 runas entre todos · 0 runas propias con tokens y objetivos de Reino, alianza y torres. Con 25 tokens comprados llegas a 9.600 puntos.',
 'Hasta 12.000 puntos gratis. La segunda parte continúa en 24.480 puntos.',
 '25.200 runas sin tokens o unas 15.000 con tokens y objetivos de Reino, alianza y torres.'
 ][i];
 return `<details class="bq-card" ${i===0?'open':''}><summary>${title}</summary><p>${note}</p>
 <table><thead><tr><th>Puntos</th><th>Cristales</th><th>Premios</th></tr></thead><tbody>${counts.map((n,k)=>row(i,n,k,points?.[k]??(i===0?n*400:24480+k*480))).join('')}</tbody></table>
 ${i===2?'<h3>Posibles premios extra</h3>'+crop(i,10,708,1060,222,'Posibles premios extra'):''}</details>`;
}
export function banquet(){
 return `<section class="container bq"><div class="bq-cost"><strong>300 <span>runas por cristal</span></strong><strong>400 <span>puntos por cristal</span></strong><small>300 + 100 <span>por comprar y abrir</span></small></div>
 <h2>Hitos y recompensas</h2><p>Abre cada tramo y toca un premio para ampliar la lámina original.</p>
 ${sheets.map(panel).join('')}
 <h2>Infografías originales</h2><p>© @elomega_mcoc · El Omega YT</p><div class="bq-gallery">${sheets.map(([,title],i)=>`<figure>${crop(i,0,0,1080,1080,title)}<figcaption>${title}</figcaption></figure>`).join('')}</div></section>`;
}
