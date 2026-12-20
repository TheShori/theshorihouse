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
].map(s=>s.split('|'));

// The worksheet tests its bonus using the raw budget, but awards only whole purchases.
const tiers=[[3600,2000],[3200,1900],[2800,1500],[2000,1400],[1600,1300],[800,900],[400,500]];
export function estimate(units,doom,tower=700,reinvest=true){
 const bought=Math.floor(units/300), base=5*100+5*80+tower;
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
const groups=[3,1,0];
export function calculator(lang){
 const t=i=>labels[i][lang],name=i=>copy[i][lang];
 const field=(id,label,value)=>`<label>${label}<input name="${id}" type="number" inputmode="numeric" min="0" max="${id==="tokens"?249999:99999999}" step="1" value="${value}"></label>`;
 return `<form class="bc" autocomplete="off">
 <header><h2>${t(0)}</h2><button type="reset">${t(9)}</button></header>
 <div class="bc-fields">${field('units',t(1),0)}${field('tokens',t(2),25)}</div>
 <div class="bc-total"><div aria-live="polite">${t(3)}<strong data-out="total"></strong></div>
 <div>${name(9)}<b data-out="paid"></b></div><div>Doomscrip<b data-out="doom"></b></div><div>${t(4)}<b data-out="free"></b></div></div>
 <div class="bc-target"><label>${t(13)}<select name="target">${[[13600,'Wolverine (Weapon X)'],[16400,'Jessica Jones'],[26400,'Doctor Doom (Doomsday)'],[33600,'Hercules'],[75600,name(2)+' · 48'],[403600,name(2)+' · 108']].map(([n,s])=>`<option value="${n}" ${n===33600?'selected':''}>${s} · ${n.toLocaleString(document.documentElement.lang)}</option>`).join('')}</select></label>
 <div>${t(14)}<b data-out="extra"></b></div></div>
 <details><summary>${t(5)}</summary><div class="bc-fields">${field('doom',t(18),10000)}${field('tower',t(7),700)}</div>
 <label><input type="checkbox" name="reinvest" checked> ${t(8)}</label>
 <p>${t(19)} · <b data-out="bought"></b> × 300 · ${t(6)} · <b data-out="left"></b></p>
 <p>Accolades · 5 × 100 + 5 × 80 = 900 pts<br>${t(8)} · <b data-out="bonus"></b> pts</p>
 <p>${t(16)}</p><p>${t(17)}</p><p>${t(20)}</p></details>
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
 function update(e){
  if(e?.target===fields.tokens)fields.doom.value=Math.min(read('tokens'),249999)*400;
  if(e?.target===fields.doom)fields.tokens.value=read('doom')%400?'':read('doom')/400;
  const u=read('units'),d=read('doom'),args=[u,d,read('tower'),fields.reinvest.checked];
  const {total,bought,bonus,free}=estimate(...args);
  Object.entries({total,bought,free,bonus,doom:d,paid:bought*400,left:u%300,extra:extra(read('target'),...args)}).forEach(([k,v])=>put(k,v));
  groups.forEach((id,i)=>{
   const milestones=events[id],count=milestones.filter(([n])=>n<=total).length,next=milestones[count]?.[0];
   put('count'+id,count+' / '+milestones.length);
   put('next'+id,next?t(10)+' · '+fmt(next)+' · '+t(12)+' '+fmt(next-total)+' pts':t(11));
   form.querySelectorAll('progress')[i].value=count;
   rows[i].forEach((r,j)=>r.classList.toggle('bc-met',j<count));
  });
 }
 form.oninput=update;
 form.onreset=()=>setTimeout(update,0);
 form.onsubmit=e=>e.preventDefault();
 update();
}
