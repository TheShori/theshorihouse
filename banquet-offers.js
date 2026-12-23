import {copy,rewards} from './banquet-data.js?v=realm4';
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
 <div id="bo-store" hidden><h2>${offers} · ${t('Tienda web|Web store|Loja web|Boutique en ligne|Webshop|Negozio web')}</h2>
 <p>${t('Precios de España · Bonus web incluido en el total de runas.|Spanish prices · Web bonus included in total units.|Preços da Espanha · Bônus web incluído no total.|Prix espagnols · Bonus web inclus dans les unités.|Preise in Spanien · Webbonus in der Summe enthalten.|Prezzi spagnoli · Bonus web incluso nelle unità.')}</p>
 <div class="bo-grid">${bundles.map(({price,base,bonus,items},i)=>`<article>
 <div class="bo-head"><span style="background-position:${(4-i)*25}% 0"></span><div><h3>${t(titles[i])}</h3><b>${euro(price/100)}</b></div></div>
 ${[0,3,8,4,1,2,5,6,7].filter(j=>items[j]).map(j=>`<div class="bo-row"><span style="background-position:${j*12.5}% 0"></span><div>${labels[j]}${j===0?`<small>${fmt(base)} + ${fmt(bonus)} web</small>`:''}</div><b>×${fmt(items[j])}</b></div>`).join('')}
 </article>`).join('')}</div></div>`;
}
