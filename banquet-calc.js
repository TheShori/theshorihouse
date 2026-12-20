import {events,copy} from './banquet-data.js';
const labels=[
'Calculadora del Banquete|Banquet calculator|Calculadora do Banquete|Calculateur du Banquet|Bankett-Rechner|Calcolatore del Banchetto',
'Runas disponibles|Available units|Unidades disponíveis|Unités disponibles|Verfügbare Einheiten|Unità disponibili',
'Cristales de Doomscrip|Doomscrip crystals|Cristais de Doomscrip|Cristaux Doomscrip|Doomscrip-Kristalle|Cristalli Doomscrip',
'Puntos estimados|Estimated points|Pontos estimados|Points estimés|Geschätzte Punkte|Punti stimati',
'Gratis|Free|Grátis|Gratuits|Gratis|Gratis',
'Desglose y ajustes|Breakdown and settings|Detalhes e ajustes|Détails et réglages|Details und Einstellungen|Dettagli e impostazioni',
'Runas sobrantes|Units left|Unidades restantes|Unités restantes|Restliche Einheiten|Unità rimaste',
'Torre · estimación editable|Tower · editable estimate|Torre · estimativa editável|Tour · estimation modifiable|Turm · Schätzung anpassbar|Torre · stima modificabile',
'Reinvertir premios de los eventos|Reinvest event rewards|Reinvestir prêmios dos eventos|Réinvestir les récompenses|Eventbelohnungen reinvestieren|Reinvesti i premi degli eventi',
'Restablecer|Reset|Redefinir|Réinitialiser|Zurücksetzen|Ripristina',
'Próximo hito|Next milestone|Próxima meta|Prochain palier|Nächster Meilenstein|Prossimo traguardo',
'Mínimos personales cubiertos|Personal targets met|Metas pessoais atingidas|Objectifs personnels atteints|Persönliche Ziele erreicht|Obiettivi personali raggiunti',
'Faltan|Remaining|Faltam|Il manque|Noch nötig|Mancano',
'Objetivo|Target|Objetivo|Objectif|Ziel|Obiettivo',
'Runas adicionales|Extra units|Unidades extras|Unités en plus|Weitere Einheiten|Unità aggiuntive',
'La marca verde indica tu mínimo personal. Las metas colectivas siguen siendo necesarias.|Green marks your personal minimum. Group goals still apply.|Verde indica o mínimo pessoal. As metas coletivas ainda são necessárias.|Le vert indique ton minimum personnel. Les objectifs collectifs restent nécessaires.|Grün zeigt dein persönliches Minimum. Gruppenziele bleiben erforderlich.|Il verde indica il minimo personale. Servono anche gli obiettivi comuni.',
'Paragón o superior · Cada selector permite elegir 1 superior o 2 mayores. La simulación usa el superior.|Paragon+ · Each selector offers 1 Superior or 2 Greater. This estimate uses Superior.|Paragon+ · Cada seletor oferece 1 Superior ou 2 Maiores. O cálculo usa o Superior.|Parangon+ · Chaque sélecteur propose 1 Superior ou 2 Greater. Calcul avec le Superior.|Paragon+ · Je Auswahl 1 Superior oder 2 Greater. Berechnung mit Superior.|Paragon+ · Ogni selettore offre 1 Superior o 2 Greater. Calcolo con Superior.',
'El modelo supone que aportas 50 runas extra para completar las 550 de Alianza hasta 600. No se descuentan del presupuesto.|The model assumes 50 extra units to top up 550 Alliance units to 600. They are outside your budget.|O modelo supõe 50 unidades extras para completar 600 com as 550 da aliança, fora do orçamento.|Le modèle suppose 50 unités hors budget pour compléter les 550 de l’alliance et atteindre 600.|Das Modell setzt 50 zusätzliche Einheiten außerhalb des Budgets voraus, um 550 aus der Allianz auf 600 zu ergänzen.|Il modello presume 50 unità extra fuori budget per portare le 550 dell’alleanza a 600.',
'Puntos de Doomscrip|Doomscrip points|Pontos de Doomscrip|Points Doomscrip|Doomscrip-Punkte|Punti Doomscrip',
'Cristales comprados|Purchased crystals|Cristais comprados|Cristaux achetés|Gekaufte Kristalle|Cristalli acquistati',
'Se necesitan los premios de la alianza para esta estimación. Desactiva la reinversión si no puedes reclamarlos.|This estimate assumes alliance rewards. Disable reinvestment if unavailable.|A estimativa inclui prêmios da aliança. Desative o reinvestimento se não puder recebê-los.|Les récompenses d’alliance sont incluses. Désactive le réinvestissement si elles sont indisponibles.|Allianzbelohnungen sind eingerechnet. Ohne diese bitte Reinvestition deaktivieren.|La stima include i premi alleanza. Disattiva il reinvestimento se non puoi ottenerli.'
,
'Por hitos|By milestone|Por metas|Par palier|Meilensteine|Per traguardi',
'Modelo de la hoja|Spreadsheet model|Modelo da planilha|Modèle du tableur|Tabellenmodell|Modello del foglio',
'Incluir premios de alianza|Include alliance rewards|Incluir prêmios da aliança|Inclure les gains d’alliance|Allianzbelohnungen einrechnen|Includi premi alleanza',
'Runas por conseguir|Units to earn|Unidades a ganhar|Unités à gagner|Erwartete Einheiten|Unità da ottenere',
'Runas recuperadas|Units returned|Unidades recuperadas|Unités récupérées|Erhaltene Einheiten|Unità recuperate',
'Cristales de premio|Reward crystals|Cristais de prêmio|Cristaux gagnés|Belohnungskristalle|Cristalli premio',
'Packs opcionales · USD|Optional packs · USD|Pacotes opcionais · USD|Lots facultatifs · USD|Optionale Pakete · USD|Pacchetti opzionali · USD',
'Estimación con un 50 % extra salvo Namor. Comprueba los precios en la tienda.|Estimated +50% except Namor. Check store prices.|Estimativa de +50% exceto Namor. Confira os preços na loja.|Estimation +50 % sauf Namor. Vérifie les prix en boutique.|Geschätzt +50 % außer Namor. Preise im Shop prüfen.|Stima +50% tranne Namor. Verifica i prezzi in negozio.',
'Elige un hito de las tablas para calcular lo que te falta.|Select a milestone below to calculate the gap.|Selecione uma meta para calcular o que falta.|Choisis un palier pour calculer le reste.|Wähle ein Ziel in der Tabelle.|Seleziona un traguardo per calcolare quanto manca.',
'Galardones 2026|Accolades 2026|Galardões 2026|Distinctions 2026|Auszeichnungen 2026|Riconoscimenti 2026',
'Solo apertura · Hasta 5 de cada tipo|Opening only · Up to 5 of each|Só abertura · Até 5 de cada|Ouverture seule · 5 de chaque maximum|Nur Öffnung · Jeweils bis zu 5|Solo apertura · Fino a 5 per tipo',
'Usar los 10|Use all 10|Usar os 10|Les 10|Alle 10|Usa tutti e 10'
].map(s=>s.split('|'));

// The worksheet tests its bonus using the raw budget, but awards only whole purchases.
const tiers=[[3600,2000],[3200,1900],[2800,1500],[2000,1400],[1600,1300],[800,900],[400,500]];
export function accolades(greater,superior){
 const count=n=>Math.min(5,Math.max(0,Math.floor(Number(n)||0)));
 return count(greater)*80+count(superior)*100;
}
export function estimate(units,doom,tower=700,reinvest=true,awards=900){
 const bought=Math.floor(units/300), base=awards+tower;
 const subtotal=units*4/3+doom+base;
 const bonus=reinvest?(tiers.find(([cut])=>subtotal>=cut)?.[1]??0):0;
 return {bought,bonus,free:base+bonus,total:bought*400+doom+base+bonus};
}
export function extra(target,units,...args){
 let low=0,high=Math.ceil(target/400)*300;
 while(low<high){
  const mid=Math.floor((low+high)/2);
  if(estimate(units+mid,...args).total>=target)high=mid;
  else low=mid+1;
 }
 return low;
}
const packs=[['Peter Parker',499,225],['Star-Lord',999,465],['Tony Stark',2999,1410],['Black Panther',4999,2400],['Odin',9999,5115],['Namor',19999,7040]];
// Credit each eligible reward only once, including purchases funded by earlier rewards.
const refunds=[3,1].flatMap(id=>events[id].flatMap(([min,,loot])=>loot
 .filter(([kind])=>kind===2||kind===4)
 .map(([kind,n])=>({id,min,kind,n})))).sort((a,b)=>a.min-b.min);
export function simulate(units,tokens,alliance=true,reinvest=true,awards=0){
 let total=Math.min(25,Math.max(0,Math.floor(tokens)))*400+awards,left=units,bought=0,returned=0,crystals=0;
 function spend(){
  const n=Math.floor(left/300);
  left-=n*300;bought+=n;total+=n*400;
 }
 spend();
 if(reinvest)for(const {id,min,kind,n} of refunds){
  if(total<min)break;
  if(id===1&&!alliance)continue;
  if(kind===4){returned+=n;left+=n;spend()}
  else{crystals+=n;total+=100*n}
 }
 return {total,left,bought,returned,crystals};
}
export function remaining(target,units,...args){
 let lo=0,hi=Math.ceil(target/400)*300;
 while(lo<hi){
  const n=Math.floor((lo+hi)/2);
  if(simulate(units+n,...args).total>=target)hi=n;
  else lo=n+1;
 }
 return lo;
}
const groups=[3,1,0];
export function calculator(lang){
 const fmt=new Intl.NumberFormat(document.documentElement.lang,{useGrouping:true}).format;
 const t=i=>labels[i][lang],name=i=>copy[i][lang];
 const field=(id,label,value)=>`<label>${label}<input name="${id}" type="number" inputmode="numeric" min="0" max="${id==="tokens"?25:99999999}" step="1" value="${value}"></label>`;
 return `<form class="bc" autocomplete="off">
 <header><h2>${t(0)}</h2><button type="reset">${t(9)}</button></header>
 <div class="bc-modes"><button type="button" aria-pressed="true">${t(21)}</button><button type="button" aria-pressed="false">${t(22)}</button></div>
 <div class="bc-fields">${field('units',t(1),0)}${field('tokens',t(2)+' · 0–25',0)}</div>
 <fieldset class="bc-awards">
 <legend>${t(30)}</legend>
 <small>${t(31)}</small>
 <div class="bc-fields">${['greater','superior'].map((key,i)=>`<label>${name(12+i)} · +${i?100:80} pts<select name="${key}">${[0,1,2,3,4,5].map(n=>`<option value="${n}">${n}</option>`).join('')}</select></label>`).join('')}</div>
 <div class="bc-award-total"><button type="button" data-all>${t(32)}</button><strong>+<span data-out="awards"></span> pts</strong></div>
 </fieldset>
 <div class="bc-total"><div aria-live="polite">${t(3)}<strong data-out="total"></strong></div>
 <div>${name(9)}<b data-out="paid"></b></div><div>Doomscrip<b data-out="doom"></b></div><div>${t(4)}<b data-out="free"></b></div></div>
 <div data-live class="bc-mini"><div>${t(25)}<b data-out="returned"></b></div><div>${t(26)}<b data-out="crystals"></b></div><div>${t(6)}<b data-out="balance"></b></div></div>
 <div class="bc-target"><label>${t(13)}<select name="target">${[[13600,'Wolverine (Weapon X)'],[16400,'Jessica Jones'],[26400,'Doctor Doom (Doomsday)'],[33600,'Hercules'],[75600,name(2)+' · 48'],[403600,name(2)+' · 108']].map(([n,s])=>`<option value="${n}" ${n===33600?'selected':''}>${s} · ${n.toLocaleString(document.documentElement.lang)}</option>`).join('')}</select></label>
 <div>${t(14)}<b data-out="extra"></b></div></div>
 <div data-live><small>${t(29)}</small>
 <details><summary>${t(27)}</summary><p>${t(28)}</p>
 <div class="bc-fields">${packs.map(([name,cost,n],i)=>field('pack'+i,name+' · $'+(cost/100).toFixed(2)+' · '+fmt(n),0)).join('')}</div>
 </details><p><b data-out="usd"></b> · <b data-out="packUnits"></b> ${name(9)}</p></div>
 <details><summary>${t(5)}</summary>
 <div data-live>${field('earn',t(24),0)}<br><label><input name="ally" type="checkbox" checked> ${t(23)}</label><p>1 token = ${fmt(10000)} Doomscrip · 400 pts</p></div>
 <div data-sheet hidden class="bc-fields">${field('doom',t(18),0)}${field('tower',t(7),700)}</div>
 <label><input type="checkbox" name="reinvest" checked> ${t(8)}</label>
 <p>${t(19)} · <b data-out="bought"></b> × 300 · ${t(6)} · <b data-out="left"></b></p>
 <div data-sheet hidden><p>${t(30)} · <b data-out="sheetAwards"></b> pts<br>${t(8)} · <b data-out="bonus"></b> pts</p>
 <p>${t(16)}</p><p>${t(17)}</p><p>${t(20)}</p></div></details>
 <div class="bc-progress">${groups.map((id,i)=>`<div><strong>${name(i)}</strong><b data-out="count${id}"></b><progress max="${events[id].length}"></progress><small data-out="next${id}"></small></div>`).join('')}</div>
 <small>${t(15)}</small></form>`;
}
export function connect(root,lang){
 const form=root.querySelector('.bc'),fields=form.elements;
 const fmt=new Intl.NumberFormat(document.documentElement.lang,{useGrouping:true}).format;
 const t=i=>labels[i][lang];
 const put=(key,v)=>form.querySelector('[data-out="'+key+'"]').textContent=typeof v==='number'?fmt(v):v;
 const read=k=>Math.min(99999999,Math.max(0,Math.floor(fields.namedItem(k).valueAsNumber||0)));
 const rows=groups.map(id=>[...root.querySelectorAll('[data-bq="'+id+'"] tbody tr')]);
 let sheet=false;
 const modes=form.querySelectorAll('.bc-modes button');
 function mode(value){
  if(!value)fields.doom.value=read('tokens')*400;
  sheet=value;
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(sheet))));
  form.querySelectorAll('[data-sheet]').forEach(n=>n.hidden=!sheet);
  form.querySelectorAll('[data-live]').forEach(n=>n.hidden=sheet);
  update();
 }
 modes.forEach((b,i)=>b.onclick=()=>mode(i===1));
 groups.forEach((id,i)=>rows[i].forEach((row,j)=>{
  const n=events[id][j][0],button=document.createElement('button');
  button.type='button';button.className='bc-pick';button.title=t(13);
  button.textContent=fmt(n);
  row.querySelector('th').firstChild.replaceWith(button);
  button.onclick=()=>{
   const select=fields.namedItem('target');
   if(!Array.from(select.options).some(o=>+o.value===n))select.add(new Option(copy[i][lang]+' · '+fmt(n),n));
   select.value=n;update();select.focus({preventScroll:true});form.scrollIntoView({block:'start'});
  };
 }));
 function update(e){
  if(fields.tokens.value!==''&&e?.target===fields.tokens)fields.tokens.value=Math.min(read('tokens'),25);
  if(e?.target===fields.tokens)fields.doom.value=read('tokens')*400;
  if(e?.target===fields.doom){
   if(read('doom')>10000)fields.doom.value=10000;
   fields.tokens.value=read('doom')%400?'':read('doom')/400;
  }
  let cents=0,packUnits=0;
  packs.forEach(([,price,n],i)=>{const q=read('pack'+i);cents+=price*q;packUnits+=n*q});
  put('usd','$'+(cents/100).toFixed(2));put('packUnits',packUnits);
  const u=read('units')+(sheet?0:read('earn')+packUnits),d=sheet?read('doom'):read('tokens')*400;
  const awards=accolades(fields.greater.value,fields.superior.value);
  put('awards',awards);put('sheetAwards',awards);
  const args=[u,d,read('tower'),fields.reinvest.checked,awards],live=[u,read('tokens'),fields.ally.checked,fields.reinvest.checked,awards];
  const result=sheet?estimate(...args):simulate(...live);
  const {total,bought,left=u%300,returned=0,crystals=0,bonus=0}=result;
  const free=sheet?result.free:crystals*100+awards;
  const gap=sheet?extra(read('target'),...args):remaining(read('target'),...live);
  Object.entries({total,bought,free,bonus,doom:d,paid:bought*400,left,balance:left,returned,crystals,extra:gap}).forEach(([k,v])=>put(k,v));
  groups.forEach((id,i)=>{
   const score=id===1&&!sheet&&!fields.ally.checked?0:total;
   const milestones=events[id],count=milestones.filter(([n])=>n<=score).length,next=milestones[count]?.[0];
   put('count'+id,count+' / '+milestones.length);
   put('next'+id,next?t(10)+' · '+fmt(next)+' · '+t(12)+' '+fmt(next-score)+' pts':t(11));
   form.querySelectorAll('progress')[i].value=count;
   rows[i].forEach((r,j)=>r.classList.toggle('bc-met',j<count));
  });
 }
 form.querySelector('[data-all]').onclick=()=>{
  fields.greater.value=fields.superior.value='5';
  update();
 };
 form.oninput=update;
 form.onreset=()=>setTimeout(()=>mode(false),0);
 form.onsubmit=e=>e.preventDefault();
 update();
}
