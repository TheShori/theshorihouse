import './language.js?v=1';
import {shop,initPremium} from "./banquet-offers.js?v=12";
import {calculator,connect} from './banquet-calc.js?v=22';
import {events,rewards,copy} from './banquet-data.js?v=realm14';
const lang=['es','en','pt','fr','de','it'].indexOf(document.documentElement.lang);
const text=i=>copy[i][lang]??copy[i][0];
const item=i=>rewards[i][lang]??rewards[i][0];
const fmt=new Intl.NumberFormat(document.documentElement.lang,{useGrouping:true}).format;
const list=ids=>ids.map(id=>typeof id==='number'?item(id):id).join(' · ');
function group(i,title,note=''){
 const rank=i===2||i===4, shared=i===1||i===3;
 let iconIndex=0;
 const rows=events[i].map(([min,total,loot],index)=>{
  const goal=shared&&total!==min;
  return `<tr><th scope="row" ${shared?`data-step="#${index+1}"`:''}>${rank?min:fmt(min)}${rank?'':`<small>×${Math.ceil(min/400)}</small>`}</th>
  <td>${goal?`<strong>${text(4)} · ${fmt(total)}</strong>`:''}
  ${loot.map(([id,n],slot)=>{
   const label=`<b>×${fmt(n)}</b> ${item(id)}`;
   if(!shared)return `<div>${label}</div>`;
   const icon=iconIndex++,cols=i===1?9:10,rowsInSheet=i===1?3:11;
   if(i===3&&index>=26)return `<div class="realm-prize realm-extra"><span aria-hidden="true" style="background-image:url(./assets/realm${index+1}.webp);background-size:${loot.length*100}% 100%;background-position:${slot*100/Math.max(1,loot.length-1)}% 0"></span><span>${label}</span></div>`;
   return `<div class="realm-prize"><span aria-hidden="true" style="background-position:${icon%cols*100/(cols-1)}% ${Math.floor(icon/cols)*100/(rowsInSheet-1)}%"></span><span>${label}</span></div>`;
  }).join('')}</td></tr>`;
 }).join('');
 return `<details class="bq-card" data-bq="${i}" ${i===3?'open':''}><summary>${title} <span>${events[i].length}</span></summary>
 ${note?`<p>${note}</p>`:''}
 <table><thead><tr><th>${text(rank?6:3)}</th><th>${text(5)}</th></tr></thead><tbody>${rows}</tbody></table></details>`;
}
export function banquet(){
 const elite='Bullseye · Mantis · Dazzler · Apocalypse · Sentinel · Shocker · Galan · Super-Skrull · Rintrah · Ebony Maw · Void · Thing';
 return `<section class="container bq">
 ${shop(lang)}<div id="bo-main">${calculator(lang)}
 <div class="bq-cost"><h2>${text(8)}</h2><p>${text(15)}</p>
 <table><thead><tr><th>${text(31)}</th><th>${text(9)}</th><th>${text(10)}</th><th>${text(11)}</th><th>Σ</th></tr></thead>
 <tbody>${[['Grace',15,5],[text(12),250,80],[text(13),300,100]].map(([name,n,p])=>`<tr><th>${name}</th><td>${n}</td><td>${n}</td><td>+${p}</td><td>${n+p}</td></tr>`).join('')}</tbody></table></div>
 <p class="bq-hint">× · ${text(26)} (400 pts)</p>
 <input type="search" placeholder="${text(23)}" aria-label="${text(23)}">
 <p hidden role="status">${text(24)}</p>
 ${group(3,text(0),text(17))}
 ${group(1,text(1),text(16))}
 ${group(0,text(2),text(18)+'<br>'+elite+'<br>'+text(27))}
 ${group(4,text(7)+' · '+text(0))}
 ${group(2,text(7)+' · '+text(1))}
 <details class="bq-card"><summary>${text(19)}</summary>
 <h3>${text(13)}</h3><p>${list([item(6)+' (+5 / '+text(32)+' +5)',43,8,10,79,text(28)+' · T4 α / T7 / T5 α',text(31)+' · '+text(29),3,14])}</p>
 <h3>${text(14)}</h3><p>${list([item(6)+' (+5 / '+text(32)+' +5)',47,32,'Nexus 7★ 3→4',34,31,item(77)+' (+5)',30,29,'T5 '+item(108).slice(3),'Colossal Titan',10,52,28,35,20,27,18,text(30),text(28)+' · T7 '+text(32)])}</p></details>
 <details class="bq-card"><summary>7★ · ${text(20)} / Eidol / 2027</summary>
 <h3>${text(20)}</h3><p>Vision · Kang · Thanos · Wolverine (Weapon X) · Jessica Jones · Scarlet Witch (Classic) · Dark Phoenix · Punisher · Spider-Man (Stark Enhanced) · Spider-Man 2099 · Masacre · ${list([35,13])}</p>
 <h3>Eidol 7★</h3><p>Isophyne · Lumatrix · Solvarch · Imperiosa<br>A1 / A2 · A3 (Sig. 20) · A4 (Sig. 100) · A5 / A6 (R6, Sig. 200)</p>
 <h3>${text(21)}</h3><p>7★ · First Appearance · Sig. 200 · A3<br>06/01/2027 — 05/01/2028 · 18:00 UTC</p></details>
 <a href="https://playcontestofchampions.com/news/the-latverian-vaults-banquet-details/" target="_blank" rel="noopener">${text(22)} ↗</a></div></section>`;
}
export function initBanquet(root){
 connect(root,lang);
 initPremium(root);
 const tabs=root.querySelectorAll(".bo-tabs button");
 for(const tab of tabs)tab.onclick=()=>tabs.forEach(b=>{
  b.setAttribute("aria-pressed",String(tab===b));
  root.querySelector("#"+b.getAttribute("aria-controls")).hidden=tab!==b;
 });
 const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[.,]/g,'');
 const groups=[...root.querySelectorAll('details:has(table)')].map(el=>({el,open:el.open,rows:[...el.querySelectorAll('tbody tr')].map(row=>[row,normalize(row.textContent)])}));
 root.querySelector('input[type=search]').oninput=e=>{
  const q=normalize(e.target.value.trim());
  for(const g of groups){
   for(const [row,s] of g.rows)row.hidden=!s.includes(q);
   g.el.hidden=g.rows.every(([r])=>r.hidden);
   g.el.open=q?!g.el.hidden:g.open;
  }
  root.querySelector('[role=status]').hidden=groups.some(g=>!g.el.hidden);
 };
}
