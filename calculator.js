import {tr} from './language.js?v=1';
import {esc} from './core.js';
import {icon} from './icons.js';

const KEY='shori-house-top30';
const classes={
  science:['Científico','#66d88c'], mystic:['Místico','#c398ff'],
  cosmic:['Cósmico','#71d4ff'], skill:['Hábil','#ff8481'],
  tech:['Tecnológico','#829dff'], mutant:['Mutante','#ffcf59']
};
const fmt=v=>Math.round(v).toLocaleString('es-ES',{useGrouping:'always'});
const norm=s=>String(s??'').toLowerCase().replaceAll('æ','ae').normalize('NFD').replace(/[^a-z0-9]/g,'');
const ascMax=(ch,stars)=>stars===6?1:ch.asc;
const validSig=s=>Number.isInteger(s)&&s>=0&&s<=200;

// Each rank uses its own 21 Kabam samples at max level. Only interpolate within
// the enclosing interval. Ascension+ rounds after each step, like the ranking.
export function estimate(ch,{stars,rank,asc,sig}){
  const curve=ch.ranks[stars]?.[rank];
  if(!curve||![6,7].includes(stars)||!Number.isInteger(rank)||!validSig(sig)||
      !Number.isInteger(asc)||asc<0||asc>ascMax(ch,stars))throw Error('Combinación de prestigio no disponible.');
  const i=Math.floor(sig/10), rem=sig%10;
  let value=curve[i];
  if(rem)value=Math.round((value*(10-rem)+curve[i+1]*rem)/10);
  if(stars===7)for(let a=1;a<=asc;a++)value=Math.round(value*(a===1?1.0799:1.07995)/10)*10;
  return {value,estimated:!!rem||(stars===7&&asc>0)};
}

export function top30(values){
  const sorted=values.filter(Number.isFinite).sort((a,b)=>b-a).slice(0,30);
  return sorted.length?sorted.reduce((a,b)=>a+b,0)/sorted.length:0;
}

export function validateRoster(roster,champions){
  if(!Array.isArray(roster)||roster.length>1000)throw Error('El archivo no contiene un equipo válido.');
  const seen=new Set();
  return roster.map(x=>{
    const legacy=typeof x?.state==='string'&&/^r[1-6](_a[1-4])?$/.test(x.state);
    const ch=legacy?champions.find(c=>[c.name,c.en].some(n=>norm(n)===norm(x.name))):
      champions.find(c=>c.id===x?.id);
    if(!ch)throw Error('Campeón desconocido. Comprueba los nombres del archivo.');
    const {stars,rank,asc,sig}=legacy?{stars:7,rank:+x.state[1],asc:+(x.state[4]||0),sig:x.sig}:x;
    const row={id:ch.id,name:ch.name,stars,rank,asc,sig};
    try{estimate(ch,row)}catch{throw Error('Revisa las estrellas, el rango, la ascensión y la singularidad de '+ch.name+'.')}
    const key=ch.id+'/'+stars;
    if(seen.has(key))throw Error('Hay dos copias de '+ch.name+' con las mismas estrellas.');
    seen.add(key);
    return row;
  });
}

function portrait(ch){
  const [label,color]=classes[ch.group];
  const src=`https://summoners-hub.shared.mcoc-cdn.net/production/${ch.id}/portrait/${ch.id}.webp`;
  return `<span class="pc-face" style="--class:${color}"><b>${esc(ch.name.slice(0,2))}</b><img loading="lazy" alt="" src="${esc(src)}"></span>
    <span class="pc-name">${esc(ch.name)}<small style="color:${color}">${label}</small></span>`;
}
const trash=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"/></svg>`;
const option=(v,label,selected,disabled=false)=>`<option value="${v}" ${v===selected?'selected':''} ${disabled?'disabled':''}>${label}</option>`;

export function initCalculator(root){
  const controller=new AbortController();
  const {signal}=controller;
  const $=s=>root.querySelector(s);
  let roster=[], champions=[], byId, editing=-1, group='', protectOld=false;

  async function load(){
    root.innerHTML='<p class="loading">Cargando campeones…</p>';
    try{
      champions=(await Promise.all(Object.keys(classes).map(async group=>{
        const res=await fetch(new URL('./data/prestige/'+group+'.json',import.meta.url),{signal});
        if(!res.ok)throw Error();
        return (await res.json()).map(ch=>({...ch,group}));
      }))).flat().sort((a,b)=>a.name.localeCompare(b.name,'es'));
    }catch{
      if(signal.aborted)return;
      root.innerHTML='<p role="alert">No se han podido cargar los campeones. Tu equipo se conserva.</p><button class="btn">Reintentar</button>';
      $('button').onclick=load;
      return;
    }
    if(signal.aborted)return;
    byId=new Map(champions.map(ch=>[ch.id,ch]));
    mount();
    try{roster=validateRoster(JSON.parse(localStorage.getItem(KEY)||'[]'),champions)}
    catch(e){
      protectOld=true;
      status('No se pudo recuperar el equipo anterior. '+e.message+' Se conserva la copia anterior. Exporta el nuevo equipo para guardarlo.');
    }
    render();
  }

  function mount(){
    root.innerHTML=`
    <div class="pc-summary">
      <div class="pc-result">${icon('trophy')}<div><span>Prestigio global</span><strong data-average aria-live="polite">0</strong></div></div>
      <div class="pc-progress"><div><b data-count></b><span data-kind></span></div>
        <div class="pc-meter" aria-hidden="true">${'<i></i>'.repeat(30)}</div>
        <small data-note></small>
      </div>
      <button class="btn" data-add><span aria-hidden="true">＋</span> Añadir campeón</button>
    </div>
    <p data-status role="status"></p>
    <div class="pc-tools">
      <h2 data-heading></h2>
      <div><button data-sort>↓ Ordenar por prestigio</button><button data-import>Importar</button>
      <button data-export>Exportar</button><button data-clear>${trash} Borrar todo</button></div>
      <input type="file" accept="application/json,.json" hidden data-file>
    </div>
    <div data-rows></div>
    <div data-inline>
      <div class="pc-picker">
        <label class="pc-search">${icon('search')}<input type="search" aria-label="Buscar campeón" placeholder="Buscar campeón…" autocomplete="off"></label>
        <div class="pc-classes">
          <button data-class="">Todas</button>
          ${Object.entries(classes).map(([k,[name,color]])=>`<button data-class="${k}" style="--class:${color}">${name}</button>`).join('')}
        </div>
        <div class="pc-list"></div>
      </div>
    </div>
    <dialog aria-label="Selección de campeón"><div class="pc-tools"><h2 data-title></h2><button class="icon-btn" data-close aria-label="Cerrar">×</button></div></dialog>
    <details class="pc-info">
      <summary>¿Cómo se calcula el prestigio?</summary>
      <p>La media usa los 30 valores más altos. Si faltan campeones, se promedian solo los que has añadido. Puedes incluir un mismo campeón de 6★ y de 7★ una vez por rareza.</p>
      <p>Se usa el nivel máximo del rango, sin reliquias ni maestrías. x0 equivale a sin despertar. Las tablas de <a href="https://playcontestofchampions.com/academy/prestige-calculator/" target="_blank" rel="noopener">Kabam</a> van de 10 en 10. En x147 se toma el valor de x140 más el 70 % de la diferencia hasta x150 del mismo campeón, rareza y rango.</p>
      <p>En 7★ se estima la subida de cada ascensión según el método de <a href="https://mcoc.gg/" target="_blank" rel="noopener">mcoc.gg</a>. En 6★ la ascensión no cambia el prestigio. El símbolo ≈ identifica estimaciones y medias que las incluyen.</p>
      <p>Tu equipo se guarda en este navegador. Exporta una copia para llevarlo a otro dispositivo.</p>
    </details>`;
    root.addEventListener('error',e=>{if(e.target.matches('img'))e.target.remove()},true);
    const dialog=$('dialog');
    dialog.onclose=()=>{$('[data-inline]').append($('.pc-picker'));editing=-1};
    $('[data-close]').onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    $('.pc-search input').oninput=filterList;
    $('.pc-search input').onkeydown=e=>{
      if(e.key==='Enter'&&!e.isComposing&&$('.pc-list').querySelectorAll('button:enabled').length===1)
        $('.pc-list button:enabled').click();
    };
    $('[data-add]').onclick=()=>{
      if(roster.length)openPicker(-1);
      else $('.pc-search input').focus();
    };
    $('[data-sort]').onclick=()=>{roster.sort((a,b)=>score(b).value-score(a).value);commit()};
    $('[data-clear]').onclick=()=>{
      if(confirm(tr('¿Borrar todos los campeones del equipo?'))){roster=[];commit()}
    };
    $('[data-export]').onclick=()=>{
      const url=URL.createObjectURL(new Blob([JSON.stringify(roster,null,2)],{type:'application/json'}));
      const a=document.createElement('a');
      a.href=url;a.download='theshori-equipo-top30.json';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    $('[data-import]').onclick=()=>$('[data-file]').click();
    $('[data-file]').onchange=async e=>{
      try{
        const file=e.target.files[0];
        if(!file)return;
        if(file.size>500000)throw Error('El archivo es demasiado grande.');
        const incoming=validateRoster(JSON.parse(await file.text()),champions);
        if(signal.aborted||((roster.length||protectOld)&&!confirm(tr('¿Sustituir tu equipo guardado por el archivo?'))))return;
        roster=incoming;protectOld=false;commit();
      }catch(err){status(err.message)}finally{e.target.value=''}
    };
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b)return;
      if(b.hasAttribute('data-class')){group=b.dataset.class;filterList()}
      if(b.dataset.pick)choose(byId.get(b.dataset.pick));
      if(b.hasAttribute('data-edit'))openPicker(+b.closest('[data-index]').dataset.index);
      if(b.hasAttribute('data-remove')){roster.splice(+b.closest('[data-index]').dataset.index,1);commit()}
    });
    $('[data-rows]').oninput=e=>{
      const el=e.target;
      if(!el.matches('[data-sig]'))return;
      const i=+el.closest('[data-index]').dataset.index;
      if(!validSig(el.valueAsNumber)){
        el.setAttribute('aria-invalid','true');
        status('Escribe un número entero de 0 a 200. Se mantiene la última singularidad válida.');
        return;
      }
      el.removeAttribute('aria-invalid');
      roster[i].sig=el.valueAsNumber;
      save();recalculate();
    };
    $('[data-rows]').addEventListener('focusout',e=>{
      if(!e.target.matches('[data-sig]'))return;
      e.target.value=roster[+e.target.closest('[data-index]').dataset.index].sig;
      e.target.removeAttribute('aria-invalid');
      if(!protectOld&&$('[data-status]').textContent.startsWith('Escribe'))status('');
    });
    $('[data-rows]').onchange=e=>{
      const k=e.target.dataset.field;
      if(!k)return;
      const el=e.target.closest('[data-index]'), i=+el.dataset.index;
      const row=roster[i];
      row[k]=+e.target.value;
      if(k==='stars'){
        row.rank=Math.min(row.rank,Object.keys(byId.get(row.id).ranks[row.stars]).length);
        row.asc=0;
      }
      save();
      el.outerHTML=rowHTML(row,i);
      recalculate();
      $(`[data-index="${i}"] [data-field="${k}"]`).focus({preventScroll:true});
    };
  }

  function status(msg){$('[data-status]').textContent=msg}
  function save(){
    if(protectOld)return;
    try{localStorage.setItem(KEY,JSON.stringify(roster));status('')}
    catch{status('No se pudo guardar en este navegador. Exporta una copia.')}
  }
  function commit(){save();render()}
  function available(ch,index){
    return [7,6].filter(s=>ch.ranks[s]&&!roster.some((r,i)=>i!==index&&r.id===ch.id&&r.stars===s));
  }
  function openPicker(i){
    editing=i;
    const dialog=$('dialog');
    $('[data-title]').textContent=i===-1?'Añadir campeón':'Cambiar campeón';
    dialog.append($('.pc-picker'));
    resetPicker();
    dialog.showModal();
    $('.pc-search input').focus();
  }
  function resetPicker(){group='';$('.pc-search input').value='';filterList()}
  function filterList(){
    const q=norm($('.pc-search input').value);
    for(const b of root.querySelectorAll('[data-class]'))b.setAttribute('aria-pressed',String(group===b.dataset.class));
    const list=$('.pc-list');
    list.innerHTML=champions.filter(ch=>(!group||group===ch.group)&&
      [ch.name,ch.en,ch.id].some(name=>norm(name).includes(q))).map(ch=>{
      const stars=available(ch,editing);
      return `<button data-pick="${esc(ch.id)}" ${stars.length?'':'disabled'}>${portrait(ch)}
        <small>${stars.length?stars.join('★ · ')+'★':'En equipo'}</small></button>`;
    }).join('')||'<p>Sin resultados. Prueba otro nombre o clase.</p>';
    list.scrollTop=0;
  }
  function choose(ch){
    const choices=available(ch,editing);
    if(!choices.length)return;
    const prev=roster[editing];
    const stars=choices.includes(prev?.stars)?prev.stars:choices[0];
    const row={id:ch.id,name:ch.name,stars,rank:Math.min(prev?.rank??5,Object.keys(ch.ranks[stars]).length),
      asc:prev?.stars===stars?Math.min(prev.asc,ascMax(ch,stars)):0,sig:prev?.sig??200};
    const i=prev?editing:roster.length;
    roster[i]=row;
    if($('dialog').open)$('dialog').close();
    commit();
    const el=$(`[data-index="${i}"]`);
    el.scrollIntoView({block:'nearest'});
    el.querySelector('[data-edit]').focus({preventScroll:true});
  }
  function rowHTML(row,i){
    const ch=byId.get(row.id), {stars,rank,asc,sig}=row;
    const choices=available(ch,i);
    const select=(title,field,options,disabled=false)=>`<label><span>${title}</span>
      <select aria-label="${title} de ${esc(ch.name)}" data-field="${field}" ${disabled?'disabled':''}>${options.join('')}</select></label>`;
    const max=ascMax(ch,stars);
    return `<div class="pc-row" data-index="${i}">
      <button class="pc-champ" data-edit aria-label="Cambiar ${esc(ch.name)}"><span data-place></span>${portrait(ch)}${icon('chevron')}</button>
      ${select('Estrellas','stars',[7,6].filter(s=>ch.ranks[s]).map(s=>option(s,s+'★',stars,!choices.includes(s))))}
      ${select('Rango','rank',Object.keys(ch.ranks[stars]).reverse().map(r=>option(+r,'R'+r,rank)))}
      ${select('Ascensión','asc',Array.from({length:max+1},(_,a)=>option(a,a?'Asc. '+a:'Base',asc)),!max)}
      <label><span>Singularidad</span><input aria-label="Singularidad de ${esc(ch.name)}" data-sig type="number" step="1" min="0" max="200" inputmode="numeric" value="${sig}"></label>
      <div class="pc-value"><span>Prestigio</span><strong data-score></strong></div>
      <button data-remove aria-label="Quitar ${esc(ch.name)}">${trash}</button>
      ${stars===6&&asc?'<small>La ascensión de 6★ no cambia el prestigio.</small>':''}
    </div>`;
  }
  function render(){
    const empty=!roster.length;
    $('[data-heading]').textContent=empty?'Elige tu primer campeón':'Mi equipo · '+roster.length;
    for(const b of root.querySelectorAll('[data-clear],[data-sort],[data-export]'))b.hidden=empty;
    $('[data-inline]').hidden=!empty;
    $('[data-rows]').innerHTML=roster.map(rowHTML).join('');
    if(empty){editing=-1;resetPicker()}
    recalculate();
  }
  function score(r){return estimate(byId.get(r.id),r)}
  function recalculate(){
    const rows=roster.map((r,i)=>({...score(r),i})).sort((a,b)=>b.value-a.value);
    const included=rows.slice(0,30);
    const estimated=included.some(r=>r.estimated);
    $('[data-average]').textContent=(estimated?'≈ ':'')+fmt(top30(included.map(r=>r.value)));
    $('[data-count]').textContent=included.length+' / 30 campeones';
    $('[data-kind]').textContent=rows.length<30?'Media provisional':'TOP 30';
    $('[data-note]').textContent=rows.length>30?'Los puestos a partir del 31 quedan fuera de la media.':
      rows.length?'≈ Estimación · x0 sin despertar · x200 máximo':'Elige un campeón para empezar. Puedes añadir más de 30.';
    root.querySelectorAll('.pc-meter i').forEach((el,i)=>el.classList.toggle('filled',i<included.length));
    const elements=$('[data-rows]').children;
    rows.forEach(({i,value,estimated},position)=>{
      const el=elements[i];
      el.classList.toggle('pc-out',position>=30);
      el.querySelector('[data-place]').textContent='#'+(position+1);
      const output=el.querySelector('[data-score]');
      output.textContent=(estimated?'≈ ':'')+fmt(value);
      output.title=estimated?'Estimación':'Valor de Kabam';
    });
  }
  load();
  return ()=>controller.abort();
}
