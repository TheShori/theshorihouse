import {euroPacks} from './banquet-offers.js?v=10';
import {events,copy,rewards} from './banquet-data.js?v=realm12';
const labels=[
'Calculadora del Banquete|Banquet calculator|Calculadora do Banquete|Calculateur du Banquet|Bankett-Rechner|Calcolatore del Banchetto',
'Runas disponibles|Available units|Unidades disponíveis|Unités disponibles|Verfügbare Einheiten|Unità disponibili',
'Cristales de Doomscrip|Doomscrip crystals|Cristais de Doomscrip|Cristaux Doomscrip|Doomscrip-Kristalle|Cristalli Doomscrip',
'Puntos estimados|Estimated points|Pontos estimados|Points estimés|Geschätzte Punkte|Punti stimati',
'Gratis|Free|Grátis|Gratuits|Gratis|Gratis',
'Desglose y ajustes|Breakdown and settings|Detalhes e ajustes|Détails et réglages|Details und Einstellungen|Dettagli e impostazioni',
'Runas sobrantes|Units left|Unidades restantes|Unités restantes|Restliche Einheiten|Unità rimaste',
'Puntos de las Torres|Tower points|Pontos das Torres|Points des tours|Turmpunkte|Punti delle torri',
'Reinvertir premios de los eventos|Reinvest event rewards|Reinvestir prêmios dos eventos|Réinvestir les récompenses|Eventbelohnungen reinvestieren|Reinvesti i premi degli eventi',
'Restablecer|Reset|Redefinir|Réinitialiser|Zurücksetzen|Ripristina',
'Próximo hito|Next milestone|Próxima meta|Prochain palier|Nächster Meilenstein|Prossimo traguardo',
'Mínimos personales cubiertos|Personal targets met|Metas pessoais atingidas|Objectifs personnels atteints|Persönliche Ziele erreicht|Obiettivi personali raggiunti',
'Faltan|Remaining|Faltam|Il manque|Noch nötig|Mancano',
'Objetivo|Target|Objetivo|Objectif|Ziel|Obiettivo',
'Runas adicionales|Extra units|Unidades extras|Unités en plus|Weitere Einheiten|Unità aggiuntive',
'La marca verde indica tu mínimo personal. Las metas colectivas siguen siendo necesarias.|Green marks your personal minimum. Group goals still apply.|Verde indica o mínimo pessoal. As metas coletivas ainda são necessárias.|Le vert indique ton minimum personnel. Les objectifs collectifs restent nécessaires.|Grün zeigt dein persönliches Minimum. Gruppenziele bleiben erforderlich.|Il verde indica il minimo personale. Servono anche gli obiettivi comuni.',
'Paragón o superior · Cada selector permite elegir 1 superior o 2 mayores. La simulación usa el superior.|Paragon+ · Each selector offers 1 Superior or 2 Greater. This estimate uses Superior.|Paragon+ · Cada seletor oferece 1 Superior ou 2 Maiores. O cálculo usa o Superior.|Parangon+ · Chaque sélecteur propose 1 Superior ou 2 Greater. Calcul avec le Superior.|Paragon+ · Je Auswahl 1 Superior oder 2 Greater. Berechnung mit Superior.|Paragon+ · Ogni selettore offre 1 Superior o 2 Greater. Calcolo con Superior.',
'Introduce solo los puntos de apertura de los cristales de las Torres.|Enter only points for opening Tower crystals.|Inclua apenas os pontos de abertura dos cristais das Torres.|Compte uniquement les points d’ouverture des cristaux des tours.|Nur Punkte für das Öffnen der Turmkristalle eintragen.|Inserisci solo i punti di apertura dei cristalli delle torri.',
'Cristales comprados|Purchased crystals|Cristais comprados|Cristaux achetés|Gekaufte Kristalle|Cristalli acquistati',
'Incluir premios de alianza|Include alliance rewards|Incluir prêmios da aliança|Inclure les gains d’alliance|Allianzbelohnungen einrechnen|Includi premi alleanza',
'Runas por conseguir|Units to earn|Unidades a ganhar|Unités à gagner|Erwartete Einheiten|Unità da ottenere',
'Runas recuperadas|Units returned|Unidades recuperadas|Unités récupérées|Erhaltene Einheiten|Unità recuperate',
'Cristales de premio|Reward crystals|Cristais de prêmio|Cristaux gagnés|Belohnungskristalle|Cristalli premio',
'Packs opcionales · USD|Optional packs · USD|Pacotes opcionais · USD|Lots facultatifs · USD|Optionale Pakete · USD|Pacchetti opzionali · USD',
'Estimación con un 50 % extra salvo Namor. Comprueba los precios en la tienda.|Estimated +50% except Namor. Check store prices.|Estimativa de +50% exceto Namor. Confira os preços na loja.|Estimation +50 % sauf Namor. Vérifie les prix en boutique.|Geschätzt +50 % außer Namor. Preise im Shop prüfen.|Stima +50% tranne Namor. Verifica i prezzi in negozio.',
'Elige un hito de las tablas para calcular lo que te falta.|Select a milestone below to calculate the gap.|Selecione uma meta para calcular o que falta.|Choisis un palier pour calculer le reste.|Wähle ein Ziel in der Tabelle.|Seleziona un traguardo per calcolare quanto manca.',
'Galardones 2026|Accolades 2026|Galardões 2026|Distinctions 2026|Auszeichnungen 2026|Riconoscimenti 2026',
'Solo apertura · Hasta 5 de cada tipo|Opening only · Up to 5 of each|Só abertura · Até 5 de cada|Ouverture seule · 5 de chaque maximum|Nur Öffnung · Jeweils bis zu 5|Solo apertura · Fino a 5 per tipo',
'Usar los 10|Use all 10|Usar os 10|Les 10|Alle 10|Usa tutti e 10',
'Puntos actuales|Current points|Pontos atuais|Points actuels|Aktuelle Punkte|Punti attuali',
'Introduce solo recursos pendientes. Los premios de hitos ya alcanzados se consideran cobrados.|Enter unused resources only. Earlier milestones are treated as claimed.|Informe apenas recursos pendentes. Metas já atingidas contam como resgatadas.|Indique les ressources restantes. Les paliers atteints sont considérés comme récupérés.|Nur übrige Ressourcen eingeben. Erreichte Belohnungen gelten als abgeholt.|Inserisci solo le risorse residue. I premi già raggiunti si considerano riscossi.',
'Cristales de 300 runas|300-unit crystals|Cristais de 300 unidades|Cristaux à 300 unités|Kristalle à 300 Einheiten|Cristalli da 300 unità',
'Coste adicional estimado|Estimated extra cost|Custo adicional estimado|Coût supplémentaire estimé|Geschätzte Zusatzkosten|Costo aggiuntivo stimato',
'Combinación más barata|Lowest-cost combination|Combinação mais barata|Combinaison la moins chère|Günstigste Kombination|Combinazione più economica',
'No necesitas comprar packs.|No packs needed.|Não precisa comprar pacotes.|Aucun lot nécessaire.|Keine Pakete nötig.|Nessun pacchetto necessario.',
'Objetivo personal alcanzado|Personal goal reached|Meta pessoal atingida|Objectif personnel atteint|Persönliches Ziel erreicht|Obiettivo personale raggiunto',
'Coste total con los packs manuales|Total including manual packs|Total com pacotes manuais|Total avec les lots manuels|Gesamt mit manuellen Paketen|Totale con pacchetti manuali',
'Meta colectiva|Group goal|Meta coletiva|Objectif collectif|Gemeinsames Ziel|Traguardo collettivo',
'Puntos al completar el plan|Points after the plan|Pontos ao concluir o plano|Points après le plan|Punkte nach dem Plan|Punti a fine piano',
'Se supone que puedes repetir las ofertas.|Assumes repeat purchases are allowed.|Pressupõe compras repetidas.|Les lots sont supposés renouvelables.|Mehrfachkäufe vorausgesetzt.|Si presuppongono acquisti ripetuti.'
].map(s=>s.split('|'));
export function accolades(greater,superior){
 const count=n=>Math.min(5,Math.max(0,Math.floor(Number(n)||0)));
 return count(greater)*80+count(superior)*100;
}
const defaultPacks=[['Peter Parker',499,225],['Star-Lord',999,465],['Tony Stark',2999,1410],['Black Panther',4999,2400],['Odin',9999,5115],['Namor',19999,7040]];
// Credit each eligible reward only once, including purchases funded by earlier rewards.
const refunds=[3,1].flatMap(id=>events[id].flatMap(([min,,loot])=>loot
 .filter(([kind])=>kind===2||kind===4||kind===119)
 .map(([kind,n])=>({id,min,kind,n})))).sort((a,b)=>a.min-b.min);
export function simulate(units,tokens,alliance=true,reinvest=true,awards=0,tower=0,current=0){
 let total=Math.min(25,Math.max(0,Math.floor(tokens)))*400+awards+tower+current,left=units,bought=0,returned=0,crystals=0;
 function spend(){
  const n=Math.floor(left/300);
  left-=n*300;bought+=n;total+=n*400;
 }
 spend();
 if(reinvest)for(const {id,min,kind,n} of refunds){
  if(min<=current)continue;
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
// Minimum cost to cover a deficit, using integer cents. Prefer more units at equal cost.
export function offers(gap,packs=defaultPacks){
 const cost=[0],supply=[0],choice=[],counts=packs.map(()=>0);
 for(let need=1;need<=gap;need++){
  cost[need]=Infinity;
  for(let i=0;i<packs.length;i++){
   const [,price,n]=packs[i],rest=Math.max(0,need-n);
   const c=price+cost[rest],u=n+supply[rest];
   if(c<cost[need]||(c===cost[need]&&u>supply[need])){
    cost[need]=c;supply[need]=u;choice[need]=i;
   }
  }
 }
 for(let n=gap;n>0;n-=packs[choice[n]][2])counts[choice[n]]++;
 return {counts,cents:cost[gap],units:supply[gap]};
}
// Claim newly unlocked rewards before buying the next crystal. Stop at the selected goal.
export function plan(target,units,tokens,alliance,reinvest,awards,tower,current=0){
 let points=current+Math.min(25,tokens)*400+awards+tower,bought=0,opened=0,returned=0,gap=0;
 const pending=reinvest?refunds.filter(r=>r.min>current&&(alliance||r.id!==1)):[];
 let i=0;
 while(points<target){
  if(i<pending.length&&pending[i].min<=points){
   const {kind,n}=pending[i++];
   if(kind===4)returned+=n;
   else{opened+=n;points+=100*n}
  }else{
   bought++;
   gap=Math.max(gap,bought*300-units-returned);
   points+=400;
  }
 }
 return {points,bought,opened,returned,gap};
}
const groups=[3,1,0];
export function calculator(lang){
 const fmt=new Intl.NumberFormat(document.documentElement.lang,{useGrouping:true}).format;
 const t=i=>labels[i][lang],name=i=>copy[i][lang];
 const field=(id,label,value)=>`<label>${label}<input name="${id}" type="number" inputmode="numeric" min="0" max="${id==="tokens"?25:99999999}" step="1" value="${value}"></label>`;
 return `<form class="bc" autocomplete="off">
 <header><h2>${t(0)}</h2><button type="reset">${t(9)}</button></header>
 <div class="bc-fields">${field('current',t(29),0)}${field('units',t(1),0)}</div>
 <label class="bc-market">${t(23).split(' · ')[0]}<select name="market"><option value="EUR">EUR · España</option><option value="USD">USD</option></select></label>
 <div class="bc-target"><label>${t(13)}<select name="target">
 ${events[3].map(([points,,loot],i)=>{
   const champion=loot.find(([id])=>[48,57,59].includes(id));
   const label=champion?rewards[champion[0]][lang]:name(0);
   return `<option data-event="3" value="${points}" ${points===33600?'selected':''}>#${i+1} · ${fmt(points)} · ${label}</option>`;
 }).join('')}
 <optgroup label="${name(1)}">
 ${events[1].map(([points,,loot],i)=>{
   const [id,n]=loot.find(([id])=>id===15)??loot[0];
   return `<option data-event="1" value="${points}">${name(1)} #${i+1} · ${fmt(points)} · ×${fmt(n)} ${rewards[id][lang]}</option>`;
 }).join('')}</optgroup>
 ${[[75600,name(2)+' · 48'],[403600,name(2)+' · 108']].map(([n,s])=>`<option value="${n}">${s} · ${fmt(n)}</option>`).join('')}</select></label>
 </div>
 <section class="bc-plan" aria-live="polite">
 <div class="bc-numbers"><div>${t(31)}<b data-out="need"></b></div><div>${t(14)}<b data-out="extra"></b></div><div>${t(32)}<b data-out="money"></b></div></div>
 <strong data-out="advice"></strong><div data-basket></div>
 <small data-out="combined"></small><small data-out="route"></small><small data-out="goal"></small>
 <small data-prices><span data-notice></span> ${t(39)}</small>
 </section>
 <p>${t(30)}</p>
 <div class="bc-fields">${field('tokens',t(2)+' · 0–25',0)}${field('earn',t(20),0)}</div>
 <div class="bc-tower">${field('tower',t(7),0)}<small>${t(17)}</small></div>
 <fieldset class="bc-awards">
 <legend>${t(26)}</legend>
 <small>${t(27)}</small>
 <div class="bc-fields">${['greater','superior'].map((key,i)=>`<label>${name(12+i)} · +${i?100:80} pts<select name="${key}">${[0,1,2,3,4,5].map(n=>`<option value="${n}">${n}</option>`).join('')}</select></label>`).join('')}</div>
 <div class="bc-award-total"><button type="button" data-all>${t(28)}</button><strong>+<span data-out="awards"></span> pts</strong></div>
 </fieldset>
 <div class="bc-total"><div aria-live="polite">${t(3)}<strong data-out="total"></strong></div>
 <div>${name(9)}<b data-out="paid"></b></div><div>Doomscrip<b data-out="doom"></b></div><div>${t(4)}<b data-out="free"></b></div></div>
 <div data-live class="bc-mini"><div>${t(21)}<b data-out="returned"></b></div><div>${t(22)}<b data-out="crystals"></b></div><div>${t(6)}<b data-out="balance"></b></div></div>
 <div data-live><small>${t(25)}</small>
 <details><summary>${t(23).split(' · ')[0]}</summary><p><span data-notice></span></p>
 <div class="bc-fields">${defaultPacks.map((_,i)=>field('pack'+i,'<span data-price></span>',0)).join('')}</div>
 </details><p><b data-out="usd"></b> · <b data-out="packUnits"></b> ${name(9)}</p></div>
 <details><summary>${t(5)}</summary>
 <div data-live><label><input name="ally" type="checkbox" checked> ${t(19)}</label><p>1 token = ${fmt(10000)} Doomscrip · 400 pts</p></div>
 <label><input type="checkbox" name="reinvest" checked> ${t(8)}</label>
 <p>${t(18)} · <b data-out="bought"></b> × 300 · ${t(6)} · <b data-out="left"></b></p>
 <p>${t(16)}</p></details>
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
 groups.forEach((id,i)=>rows[i].forEach((row,j)=>{
  const n=events[id][j][0],button=document.createElement('button');
  button.type='button';button.className='bc-pick';button.title=t(13);
  button.textContent=fmt(n);
  row.querySelector('th').firstChild.replaceWith(button);
  button.onclick=()=>{
   const select=fields.namedItem('target');
   let option=Array.from(select.options).find(o=>+o.value===n&&Number(o.dataset.event||0)===id);
   if(!option){option=new Option(copy[i][lang]+" · "+fmt(n),n);select.add(option);}
   option.selected=true;update();select.focus({preventScroll:true});form.scrollIntoView({block:'start'});
  };
 }));
 function update(e){
  if(fields.tokens.value!==''&&e?.target===fields.tokens)fields.tokens.value=Math.min(read('tokens'),25);
  const currency=fields.market.value;
  const packs=currency==='EUR'?euroPacks(lang):defaultPacks;
  const money=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency});
  const amount=c=>money.format(c/100);
  form.querySelectorAll('[data-price]').forEach((el,i)=>{
   el.parentElement.hidden=!packs[i];
   if(packs[i])el.textContent=packs[i][0]+' · '+amount(packs[i][1])+' · '+fmt(packs[i][2]);
  });
  form.querySelectorAll('[data-notice]').forEach(el=>el.textContent=currency==='USD'?t(24):['Solo se cuentan las runas de cada pack, incluido el bonus web.','Only units including the web bonus count.','Só contam as unidades com bônus web.','Seules les unités avec bonus web comptent.','Nur Einheiten inklusive Webbonus zählen.','Contano solo le unità con bonus web.'][lang]);
  let cents=0,packUnits=0;
  packs.forEach(([,price,n],i)=>{const q=read('pack'+i);cents+=price*q;packUnits+=n*q});
  put('usd',amount(cents));put('packUnits',packUnits);
  const u=read('units')+read('earn')+packUnits,d=read('tokens')*400,tower=read('tower');
  const awards=accolades(fields.greater.value,fields.superior.value);
  put('awards',awards);
  const current=read('current'),target=Number(fields.namedItem('target').value);
  const inputs=[u,read('tokens'),fields.ally.checked,fields.reinvest.checked,awards,tower,current];
  const {total,bought,left,returned,crystals}=simulate(...inputs);
  const free=crystals*100+awards+tower;
  const route=plan(target,...inputs),gap=route.gap;
  const offer=offers(gap,packs);
  put('need',route.bought);put('money',amount(offer.cents));
  put('advice',current>=target?t(35):gap?t(33):t(34));
  const unit=copy[9][lang];
  const basket=form.querySelector('[data-basket]');
  basket.replaceChildren();
  offer.counts.forEach((q,i)=>{
   if(!q)return;
   const line=document.createElement('div'),[title,cost,n]=packs[i];
   line.textContent=q+' × '+title+' · '+fmt(n*q)+' '+unit+' · '+amount(cost*q);
   basket.append(line);
  });
  put('combined',cents?t(36)+' · '+amount(cents+offer.cents):'');
  put('route',current>=target?'':t(38)+' · '+fmt(route.points)+' pts · '+fmt(route.bought*300)+' '+unit+' · '+t(21)+' '+fmt(route.returned)+' · '+t(22)+' '+route.opened);
  const collective=[1,3].filter(id=>id===Number(fields.namedItem("target").selectedOptions[0].dataset.event)).map(id=>[id,events[id].find(r=>r[0]===target&&r[1]>target)]).filter(([,r])=>r);
  put('goal',collective.map(([id,r])=>t(37)+' · '+copy[id===1?1:0][lang]+' '+fmt(r[1])).join(' / '));
  form.querySelector('[data-prices]').hidden=!gap;
  Object.entries({total,bought,free,doom:d,paid:bought*400,left,balance:left,returned,crystals,extra:gap}).forEach(([k,v])=>put(k,v));
  groups.forEach((id,i)=>{
   const score=id===1&&!fields.ally.checked?0:total;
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
 form.onreset=()=>setTimeout(update,0);
 form.onsubmit=e=>e.preventDefault();
 update();
}
