import {tr} from './language.js?v=1';
import {esc} from './core.js?v=imm1';
import {icon} from './icons.js?v=imm1';

const LIVE='https://raw.githubusercontent.com/TheShori/theshorihouse/immunity-data/immunities.json';
const BUNDLED=new URL('data/immunities.json',import.meta.url);
const classes={
  science:['Científico','#66d88c'],mystic:['Místico','#c398ff'],cosmic:['Cósmico','#71d4ff'],
  skill:['Hábil','#ff8481'],tech:['Tecnológico','#829dff'],mutant:['Mutante','#ffcf59'],
  other:['Otra','#bec9bc']
};
export const labels={
  bleed:'Hemorragia',poison:'Veneno',incinerate:'Incineración',shock:'Alto Voltaje',rupture:'Rotura',
  coldsnap:'Ola de frío',frostbite:'Congelación','reverse-control':'Controles invertidos',
  'armor-break':'Demolición','armor-shattered':'Armadura Astillada',
  'ability-accuracy-reduction':'Reducción de precisión de habilidades','bad-vibes':'Malas vibraciones',
  buff:'Mejoras',concussion:'Conmoción',crush:'Machaque',death:'Muerte',delirium:'Delirio',
  disintegrate:'Desintegración',disorient:'Desorientar',falter:'Flaquear','fate-seal':'Destino Sellado',
  fatigue:'Fatiga','heal-block':'Anticuraciones',infuriate:'Encolerizar',intimidate:'Intimidación',
  neuroshock:'Neuroshock',neutralize:'Neutralizar','nova-flame':'Llama Nova',nullify:'Anulación',
  petrify:'Petrificar','power-burn':'Quemapoderes','power-drain':'Drenapoderes',
  'power-lock':'Bloqueo de poder','power-steal':'Robapoderes','power-sting':'Aguijón de poder',
  precision:'Precisión',slow:'Lentitud','special-lock':'Bloqueo de superataques',
  spectre:'Espectro',stagger:'Entorpecimiento',stun:'Aturdimiento',taunt:'Provocación',wither:'Marchitar'
};
const popular=['bleed','poison','incinerate','shock','rupture','coldsnap','frostbite','reverse-control','armor-break'];
const aliases={bleed:'sangrado sangrar',poison:'envenenamiento',shock:'choque eléctrico electrocución',
  coldsnap:'helada frío',incinerate:'quemadura fuego',frostbite:'congelamiento',buff:'beneficios bonificaciones',
  'armor-break':'rompearmadura quiebre de armadura', 'reverse-control':'inversión de controles'};
const norm=s=>String(s||'').toLowerCase().replaceAll('æ','ae').normalize('NFD').replace(/[^a-z0-9]/g,'');
const nameOrder=(a,b)=>a.name.localeCompare(b.name,'es');
const colors=['#ff8585','#aadd62','#ffac62','#ffe36e','#ff9181','#8adfff','#8cacff','#c6a2ff','#ffbf9b'];
const symbols=['M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13Z M9 15l1 2',
 'M8 3h8m-6 0v7l-6 10h16l-6-10V3M8 14h8',null,
 'M14 2 4 14h7l-1 8 10-13h-7Z',
 'M4 19 10 12 7 11 15 3M9 21l8-9-3-1 6-7',
 'M2 7h15a3 3 0 1 0-3-3M2 12h18M3 17h12a3 3 0 1 1-3 3',
 'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3',
 'M2 8h19l-4-4M22 16H3l4 4','M9 3 3 6v6l4 6 4-5-3-2 5-9M16 4l5 2v6l-4 6-5 4 4-9-3-2Z'];
function mark(id){
  const n=popular.indexOf(id);
  const svg=symbols[n]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="${symbols[n]}"/></svg>`:icon(n===2?'flame':'shield');
  return `<span class="im-mark" style="--ink:${colors[n]||'#b7d6a5'}">${svg}</span>`;
}
export function catalog(data){
  if(!Number.isFinite(Date.parse(data.checked))||Object.keys(data.effects).length<40)throw Error('Datos incompletos');
  const champions=new Map(),effects=[];
  const person=id=>{
    const c=data.people[id];
    if(!/^[a-z0-9_-]+$/.test(id)||typeof c?.name!=='string'||!Object.hasOwn(classes,c.group))throw Error('Ficha inválida');
    return {...c,id};
  };
  for(const [id,e] of Object.entries(data.effects)){
    if(!/^[a-z0-9_-]+$/.test(id))throw Error('Efecto inválido');
    const name=labels[id]||e.en;
    const effect={id,name,en:e.en,terms:[name,tr(name),e.en,aliases[id]].map(norm),count:e.base.length+e.synergy.length};
    effects.push(effect);
    function add(slug,partners){
      if(!champions.has(slug)){
        const c=person(slug);
        champions.set(slug,{...c,terms:[c.name,c.en,slug,...(c.tags||[])].map(norm),effects:[]});
      }
      champions.get(slug).effects.push({...effect,partners});
    }
    for(const slug of e.base)add(slug,null);
    for(const [slug,partners] of e.synergy)add(slug,partners.map(person));
  }
  if(champions.size<170)throw Error('Faltan campeones');
  const order=id=>popular.includes(id)?popular.indexOf(id):99;
  effects.sort((a,b)=>order(a.id)-order(b.id)||tr(a.name).localeCompare(tr(b.name),globalThis.document?.documentElement?.lang||'es'));
  return {effects,champions:[...champions.values()].sort(nameOrder),checked:data.checked};
}
export function filter(rows,{selected=[],origin='',group='',query='',tier='',any=false,sort='name'}={}){
  const q=norm(query);
  const result=[];
  for(const c of rows){
    if(group&&c.group!==group||tier&&c.tier!==tier||q&&!c.terms.some(t=>t.includes(q)))continue;
    const eligible=c.effects.filter(e=>!origin||(origin==='synergy')===!!e.partners);
    const matches=selected.length?eligible.filter(e=>selected.includes(e.id)):eligible;
    if(!matches.length||(!any&&matches.length<selected.length))continue;
    result.push({...c,matches});
  }
  if(sort==='count')result.sort((a,b)=>b.matches.length-a.matches.length||nameOrder(a,b));
  if(sort==='prestige')result.sort((a,b)=>(b.prestige||0)-(a.prestige||0)||nameOrder(a,b));
  return result;
}
async function request(url,signal){
  const res=await fetch(url,{signal,cache:'no-cache',credentials:'omit'});
  if(!res.ok)throw Error('Sin conexión');
  const data=await res.json();
  return {data,view:catalog(data)};
}
const cache='shori.immune.v1';
export async function loadData(signal){
  const timed=new AbortController();
  const timer=setTimeout(()=>timed.abort(),4200);
  const abort=()=>timed.abort();
  signal.addEventListener('abort',abort,{once:true});
  try{
    const {view,data}=await request(LIVE,timed.signal);
    try{localStorage.setItem(cache,JSON.stringify(data))}catch{}
    return view;
  }catch{
    if(signal.aborted)return;
    try{return {...catalog(JSON.parse(localStorage.getItem(cache))),offline:true}}catch{}
    return {...(await request(BUNDLED,signal)).view,offline:true};
  }finally{clearTimeout(timer);signal.removeEventListener('abort',abort)}
}
function portrait(c){
  const img=/^https:\/\/cocpit-cdn\.nyc3\.cdn\.digitaloceanspaces\.com\//.test(c.img)?c.img:'';
  const fallback=/^[a-z0-9_-]+$/i.test(c.portrait||'')?`https://summoners-hub.shared.mcoc-cdn.net/production/${c.portrait}/portrait/${c.portrait}.webp`:'';
  return `<span class="im-face" aria-hidden="true"><b>${esc(c.name.slice(0,2))}</b>${img||fallback?`<img loading="lazy" decoding="async" alt="" src="${esc(img||fallback)}" data-alt="${img?fallback:''}">`:''}</span>`;
}
const prestige=c=>c.prestige?Number(c.prestige).toLocaleString('es-ES'):'';
function card(c){
  const [label,color]=classes[c.group];
  const syn=c.matches.filter(e=>e.partners).length;
  return `<button type="button" class="im-card" data-champ="${c.id}" style="--class:${color}" aria-haspopup="dialog">
    ${portrait(c)}<span class="im-info"><small>${label}${c.tier?' · '+esc(c.tier):''}</small><strong>${esc(c.name)}</strong>
    <span>${c.matches.length===1?'1 efecto':c.matches.length+' efectos'}${syn?` · <em>${syn} con sinergia</em>`:''}</span></span>
    <span class="im-icons">${c.matches.length===1 ? mark(c.matches[0].id)+esc(c.matches[0].name) : c.matches.slice(0,4).map(e=>`<span title="${esc(e.name)}" aria-label="${esc(e.name)}">${mark(e.id)}</span>`).join('')}${c.matches.length>4?'+'+(c.matches.length-4):''}</span>
    ${c.prestige?`<span class="im-pi" title="Prestigio 7★ R5, singularidad 200, sin ascensión">${icon('diamond')} ${prestige(c)}</span>`:''}</button>`;
}
function details(c,state){
  const [label,color]=classes[c.group];
  return `<button class="im-close" autofocus aria-label="Cerrar ficha" data-dismiss>×</button>
    <div class="im-bio" style="--class:${color}">${portrait(c)}<div><small>${label}${c.tier?' · '+esc(c.tier):''}</small><h2>${esc(c.name)}</h2>
    ${c.prestige?`<span>Prestigio 7★ R5 · Sig. 200 · Sin ascensión <b>${prestige(c)}</b></span>`:''}</div></div>
    ${[false,true].map(syn=>{
      const rows=c.effects.filter(e=>!!e.partners===syn).sort(nameOrder);
      return rows.length?`<h3>${syn?'Por sinergia':'Propias'}</h3>${rows.map(e=>`<div class="im-ability">${mark(e.id)}<div><b>${esc(e.name)}</b> <small>${esc(e.en)}</small>
        ${syn?`<p>Aliados de sinergia</p><div class="im-allies">${e.partners.map(p=>`<span style="--class:${classes[p.group][1]}">${portrait(p)}${esc(p.name)}</span>`).join('')}</div>`:''}</div>
        ${state.selected.includes(e.id)?'<span class="im-check">✓</span>':''}</div>`).join('')}`:'';
    }).join('')}
    <p class="im-help">Una inmunidad propia puede depender de una habilidad o de una condición del combate. Consulta la descripción del campeón en el juego.</p>
    <div class="im-links"><a href="#/tier-list">Tier List ↗</a><a href="#/prestigio">Prestigio ↗</a><a href="#/prestigio-calculadora">Calculadora TOP 30 ↗</a></div>`;
}

function mount(root,{champions,effects,checked,offline},signal){
  const initial=()=>({selected:[],origin:'',group:'',tier:'',query:'',sort:'name',any:false});
  let state=initial(),expanded=false;
  const stamp=new Date(checked).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});
  const tiers=['GOAT','GOD','SEMIGOD','USABLES','OCASIONALES','BENCH','MEME'];
  const groups=Object.entries(classes).filter(([id])=>champions.some(c=>c.group===id));
  const select=(key,label,values)=>`<select aria-label="${label}" data-field="${key}">${values.map(([id,text])=>`<option value="${id}">${text}</option>`).join('')}</select>`;
  root.innerHTML=`<div class="im-layout"><aside class="im-panel">
    <div class="im-line"><h2>${icon('shield')} Efectos <small>${effects.length}</small></h2><button data-clear>Limpiar</button></div>
    <label class="im-search">${icon('search')}<input type="search" aria-label="Buscar efecto" placeholder="Buscar efecto…" data-effect-search></label>
    <div class="im-options"></div><button class="im-more" aria-expanded="false" data-more>Todos los efectos</button>
    <div class="im-choice" hidden><button data-match="all">Todos</button><button data-match="any">Cualquiera</button></div>
    </aside><div class="im-results">
    <label class="im-search">${icon('search')}<input type="search" data-name aria-label="Buscar campeón o etiqueta" placeholder="Campeón o etiqueta, p. ej. X-Mágica"></label>
    <button class="im-refine" aria-expanded="false" data-refine>Clase, sinergias, tier y orden ${icon('chevron')}</button>
    <div class="im-advanced"><div class="im-classes"><button data-class="" style="--class:var(--accent)">Todas</button>${groups.map(([id,[label,color]])=>`<button data-class="${id}" style="--class:${color}"><i></i>${label}</button>`).join('')}</div>
    <div class="im-filters">
      ${select('origin','Origen',[['','Propias y sinergias'],['base','Solo propias'],['synergy','Solo sinergias']])}
      ${select('tier','Tier',[['','Todos los tiers'],...tiers.map(t=>[t,t])])}
      ${select('sort','Orden',[['name','Nombre A–Z'],['count','Más efectos'],['prestige','Mayor prestigio']])}
    </div></div>
    <div class="im-selected"></div>
    <div class="im-count"><h2 aria-live="polite"></h2><small>${icon('diamond')} Prestigio 7★ R5 · Sig. 200 · Sin ascensión</small></div>
    <div class="im-grid"></div>
    </div></div>
    <div class="im-source"><span>${offline?'Copia de respaldo · ':Date.now()-Date.parse(checked)>36*3600000?'Datos pendientes de actualizar · ':''}Última comprobación · ${esc(stamp)}</span>
    <span><a href="https://mcochub.insaneskull.com/immunities" target="_blank" rel="noopener noreferrer">MCOC Hub ↗</a> · <a href="#/tier-list">Tier List</a> · <a href="#/prestigio-calculadora">TOP 30</a></span></div>
    <dialog aria-label="Ficha de inmunidades" class="im-detail"></dialog>`;
  const $=s=>root.querySelector(s),list=$('.im-options'),more=$('[data-more]'),dialog=$('dialog');
  const on=(target,type,fn)=>target.addEventListener(type,fn,{signal});
  root.addEventListener('error',e=>{
    const img=e.target;
    if(!img.matches?.('.im-face img'))return;
    if(img.dataset.alt){img.src=img.dataset.alt;img.dataset.alt=''}else img.remove();
  },{capture:true,signal});
  function options(){
    const q=norm($('[data-effect-search]').value);
    const items=effects.filter(e=>e.terms.some(t=>t.includes(q)));
    list.innerHTML=items.map((e,i)=>`<button class="im-option ${!q&&i>=6?'im-extra':''}" data-effect="${e.id}" aria-pressed="${state.selected.includes(e.id)}">${mark(e.id)}<span>${esc(e.name)}</span><small>${e.count}</small></button>`).join('')||'<p class="im-help">No se encontró el efecto.</p>';
    list.classList.toggle('im-expanded',expanded||!!q);
    more.hidden=!!q;
    more.textContent=expanded?'Ver menos':'Ver los '+effects.length+' efectos';
    more.setAttribute('aria-expanded',expanded);
  }
  function render(){
    for(const b of root.querySelectorAll('[data-effect]'))b.setAttribute('aria-pressed',state.selected.includes(b.dataset.effect));
    for(const b of root.querySelectorAll('[data-class]'))b.setAttribute('aria-pressed',state.group===b.dataset.class);
    for(const b of root.querySelectorAll('[data-match]'))b.setAttribute('aria-pressed',state.any===(b.dataset.match==='any'));
    $('.im-choice').hidden=state.selected.length<2;
    $('.im-selected').innerHTML=effects.filter(e=>state.selected.includes(e.id)).map(e=>`<button data-unselect="${e.id}" aria-label="Quitar ${esc(e.name)}">${esc(e.name)} ×</button>`).join('');
    const active=[classes[state.group]?.[0],state.origin==='base'?'Solo propias':state.origin?'Solo sinergias':'',state.tier,state.sort==='count'?'Más efectos':state.sort==='prestige'?'Mayor prestigio':''].filter(Boolean);
    $('[data-refine]').firstChild.textContent=(active.join(' · ')||'Clase, sinergias, tier y orden')+' ';
    const results=filter(champions,state);
    $('.im-count h2').textContent=results.length+(results.length===1?' campeón':' campeones');
    $('.im-grid').innerHTML=results.map(card).join('')||'<div class="im-empty"><h3>Sin coincidencias</h3><p>Prueba con menos efectos o permite cualquiera de los seleccionados.</p><button data-clear>Limpiar filtros</button></div>';
  }
  on($('[data-effect-search]'),'input',options);
  on($('[data-name]'),'input',e=>{state.query=e.target.value;render()});
  on(root,'change',e=>{if(e.target.dataset.field){state[e.target.dataset.field]=e.target.value;render()}});
  on(root,'click',e=>{
    const button=e.target.closest('button');
    if(e.target===dialog||button?.hasAttribute('data-dismiss')){dialog.close();return}
    if(!button)return;
    const d=button.dataset;
    if(d.champ){
      dialog.innerHTML=details(champions.find(c=>c.id===d.champ),state);
      dialog.showModal();dialog.scrollTop=0;return;
    }
    if('refine' in d){button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')!=='true');return}
    if('more' in d){expanded=!expanded;options();return}
    if('clear' in d){
      $('[data-refine]').setAttribute('aria-expanded','false');
      state=initial();expanded=false;
      root.querySelectorAll('input').forEach(el=>el.value='');
      root.querySelectorAll('select').forEach(el=>el.selectedIndex=0);
      options();list.scrollTop=0;
    }
    if('class' in d)state.group=d.class;
    if(d.match)state.any=d.match==='any';
    const id=d.effect||d.unselect;
    if(id){
      state.selected=state.selected.includes(id)?state.selected.filter(x=>x!==id):[...state.selected,id];
      if(state.selected.length<2)state.any=false;
    }
    render();
  });
  signal.addEventListener('abort',()=>dialog.close(),{once:true});
  options();render();
}
export function initImmunities(root){
  const controller=new AbortController(),{signal}=controller;
  async function start(){
    root.innerHTML='<p class="loading">Cargando inmunidades…</p>';
    try{
      const data=await loadData(signal);
      if(!signal.aborted)mount(root,data,signal);
    }catch{
      if(signal.aborted)return;
      root.innerHTML='<div class="im-empty">No se han podido cargar las inmunidades. <button data-clear>Reintentar</button></div>';
      root.querySelector('button').onclick=start;
    }
  }
  start();
  return ()=>controller.abort();
}
