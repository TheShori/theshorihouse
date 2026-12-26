import {copy,rewards} from './banquet-data.js?v=realm11';
// Spain web store. Price in cents. Items indexed as in bq-items.webp.
export const bundles=[
 [599,150,75,250000,35,5,0,1,0,0,0],
 [999,310,155,500000,70,10,0,1,0,0,0],
 [3499,940,470,750000,210,30,1,1,0,0,0],
 [5999,1600,800,1500000,350,50,1,2,1,0,0],
 [9999,3410,1705,3000000,700,100,2,0,1,1,1]
].map(([price,base,bonus,gold,loyalty,market,red,blue,key,selector,jubilee])=>
 ({price,base,bonus,items:[base+bonus,key,selector,red,jubilee,gold,loyalty,market,blue]}));
const titles=[
 'Cartera de Peter Parker|Peter Parker’s Wallet|Carteira de Peter Parker|Portefeuille de Peter Parker|Peter Parkers Geldbörse|Portafoglio di Peter Parker',
 'Botín de Star-Lord|Star-Lord’s Loot|Saque de Star-Lord|Butin de Star-Lord|Star-Lords Beute|Bottino di Star-Lord',
 'Maletín de Tony Stark|Tony Stark’s Briefcase|Maleta de Tony Stark|Mallette de Tony Stark|Tony Starks Aktenkoffer|Valigetta di Tony Stark',
 'Tesoro de Pantera Negra|Black Panther’s Treasure|Tesouro do Pantera Negra|Trésor de Black Panther|Black Panthers Schatz|Tesoro di Pantera Nera',
 'Arca de Odín|Odin’s Vault|Arca de Odin|Coffre d’Odin|Odins Schatztruhe|Forziere di Odino'
];
export const euroPacks=lang=>bundles.map(({price,items},i)=>[titles[i].split('|')[lang],price,items[0]]);
export function shop(lang){
 const t=s=>s.split('|')[lang],locale=document.documentElement.lang;
 const fmt=new Intl.NumberFormat(locale,{useGrouping:true}).format;
 const euro=new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format;
 const labels=[copy[9][lang],t('Llave de caja de Élite de Latveria|Latverian Elite Box Key|Chave da caixa de Elite da Latvéria|Clé de boîte d’élite de Latvérie|Schlüssel für Latveria-Elitebox|Chiave della cassa élite di Latveria'),rewards[0][lang],
 t('Cristal de Banquete Superior|Superior Banquet Grace Crystal|Cristal de Banquete Superior|Cristal de banquet supérieur +|Überlegener Bankettkristall|Cristallo banchetto superiore'),rewards[14][lang],
 t('Oro|Gold|Ouro|Or|Gold|Oro'),t('Puntos de fidelidad|Loyalty points|Pontos de fidelidade|Points de fidélité|Treuepunkte|Punti fedeltà'),t('Puntos de mercado|Market points|Pontos de mercado|Points de marché|Marktpunkte|Punti mercato'),
 t('Cristal de Banquete Mayor|Greater Banquet Grace Crystal|Cristal de Banquete Maior|Cristal de banquet supérieur|Großer Bankettkristall|Cristallo banchetto maggiore')];
 const offers=t('Ofertas|Offers|Ofertas|Offres|Angebote|Offerte');
 return `<div class="bo-tabs"><button type="button" aria-pressed="true" aria-controls="bo-main">${t('Calculadora y premios|Calculator & rewards|Calculadora e prêmios|Calcul et récompenses|Rechner & Belohnungen|Calcolo e premi')}</button><button type="button" aria-pressed="false" aria-controls="bo-store">${offers.toUpperCase()}</button></div>
 <div id="bo-store" hidden>${premium(lang,labels,t,fmt)}<h2>${offers} · ${t('Tienda web|Web store|Loja web|Boutique en ligne|Webshop|Negozio web')}</h2>
 <p>${t('Precios de España · Bonus web incluido en el total de runas.|Spanish prices · Web bonus included in total units.|Preços da Espanha · Bônus web incluído no total.|Prix espagnols · Bonus web inclus dans les unités.|Preise in Spanien · Webbonus in der Summe enthalten.|Prezzi spagnoli · Bonus web incluso nelle unità.')}</p>
 <div class="bo-grid">${bundles.map(({price,base,bonus,items},i)=>`<article>
 <div class="bo-head"><span style="background-position:${(4-i)*25}% 0"></span><div><h3>${t(titles[i])}</h3><b>${euro(price/100)}</b></div></div>
 ${[0,3,8,4,1,2,5,6,7].filter(j=>items[j]).map(j=>`<div class="bo-row"><span style="background-position:${j*12.5}% 0"></span><div>${labels[j]}${j===0?`<small>${fmt(base)} + ${fmt(bonus)} web</small>`:''}</div><b>×${fmt(items[j])}</b></div>`).join('')}
 </article>`).join('')}</div></div>`;
}

// Cumulative Market Points, Realm reward, [sprite index, quantity].
export const track=[
 [25,155,[[0,1]]],[50,155,[[1,1]]],[100,310,[[2,1]]],
 [150,310,[[3,1],[4,1],[5,1]]],[200,310,[[1,1]]],[250,310,[[6,1],[4,1]]],
 [300,310,[[1,1]]],[350,310,[[4,1],[5,1]]],[400,310,[[1,1]]],
 [450,310,[[5,1]]],[500,310,[[1,2]]],[550,310,[[6,1]]],
 [600,310,[[1,2]]],[650,310,[[7,1],[5,1]]],[700,310,[[8,2]]],
 [800,620,[[5,2]]],[900,620,[[8,2]]],[1000,620,[[9,1],[10,2]]]
];
export function premiumProgress(points){
 const reached=track.filter(([threshold])=>threshold<=points);
 return {count:reached.length,realm:reached.reduce((sum,row)=>sum+row[1],0),
  remaining:reached.length===track.length?0:track[reached.length][0]-points};
}
function premium(lang,labels,t,fmt){
 const r=id=>rewards[id][lang];
 const herc=t('Hércules|Hercules|Hércules|Hercule|Herkules|Ercole');
 const names=[labels[3],r(0),r(15),'7★ · '+herc,r(16).replace('Wolverine (Weapon X)',herc),r(16),r(58),r(19),labels[1],r(19).replace('Wolverine (Weapon X)','Doctor Doom (Doomsday)'),r(14),copy[0][lang]+' · pts'];
 const prize=([id,n])=>`<div class="bo-row"><span style="background-position:${100*id/11}% 0"></span><div>${names[id]}</div><b>${id===11?'+':'×'}${fmt(n)}</b></div>`;
 return `<details class="bq-card bp"><summary>BANQUET PREMIUM TRACK <span>18</span></summary>
 <p>${t('Las compras en la tienda suman puntos de mercado. Cada hito otorga premios y puntos para el evento de Reino.|Store purchases earn Market Points. Each milestone grants rewards and Realm points.|Compras na loja dão pontos de mercado. Cada marco concede prêmios e pontos de Reino.|Les achats rapportent des points de marché. Chaque palier accorde des récompenses et des points de royaume.|Käufe geben Marktpunkte. Jede Stufe bringt Belohnungen und Punkte für das Reich.|Gli acquisti danno punti mercato. Ogni traguardo assegna premi e punti del Regno.')}</p>
 <div class="bp-score"><label>${labels[7]}<input type="number" min="0" step="1" value="0" inputmode="numeric"></label>
 <div aria-live="polite"><strong data-bp-count></strong> · ${copy[0][lang]} <b data-bp-realm></b> pts
 <progress max="18" value="0" aria-label="Banquet Premium Track"></progress>
 <small data-bp-next>${t('Hasta el siguiente hito|To next milestone|Até o próximo marco|Prochain palier|Bis zur nächsten Stufe|Al prossimo traguardo')} · <b></b> ${labels[7]}</small></div></div>
 <div class="bo-grid">${track.map(([goal,pts,loot],i)=>`<article><div class="bp-title"><strong>#${i+1}</strong> ${fmt(goal)} · ${labels[7]}</div>${loot.map(prize).join('')}${prize([11,pts])}</article>`).join('')}</div></details>`;
}
export function initPremium(root){
 const panel=root.querySelector('.bp'),input=panel.querySelector('input');
 const fmt=new Intl.NumberFormat(document.documentElement.lang,{useGrouping:true}).format;
 function refresh(){
  const {count,realm,remaining}=premiumProgress(Math.max(0,Math.floor(input.valueAsNumber||0)));
  panel.querySelector('progress').value=count;
  panel.querySelector('[data-bp-count]').textContent=count+' / '+track.length;
  panel.querySelector('[data-bp-realm]').textContent='+'+fmt(realm);
  panel.querySelector('[data-bp-next]').hidden=!remaining;
  panel.querySelector('[data-bp-next] b').textContent=fmt(remaining);
  panel.querySelectorAll('article').forEach((el,i)=>el.classList.toggle('bp-met',i<count));
 }
 input.oninput=refresh;
 refresh();
}
