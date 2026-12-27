import {publicUrl} from './routes.js';
import {measure} from './analytics.js';
import {tr,localize} from './language.js?v=1';
import {normalizeSite,esc} from './core.js?v=imm1';
import {initCalculator} from './calculator.js?v=lang1';
const state=JSON.parse(document.getElementById('sh-house-state').textContent);
localize();
const menu=document.getElementById('sh-menu'),nav=document.getElementById('sh-house-nav');
menu.onclick=()=>{const open=nav.classList.toggle('sh-open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')};
const search=document.getElementById('sh-search'),input=document.getElementById('sh-search-input');
function searchPages(){const q=input.value.toLocaleLowerCase('es');document.getElementById('sh-search-results').innerHTML=state.site.pages.filter(p=>([p.title,p.description,tr(p.title),tr(p.description)].join(' ')).toLocaleLowerCase('es').includes(q)).map(p=>`<a href="${esc(state.preview?new URL('?preview=1#/'+p.id,state.house).href:publicUrl(p.id))}"><strong>${esc(p.title)}</strong><small>${esc(p.description)}</small></a>`).join('')||'<p>No hay resultados.</p>'}
document.getElementById('sh-search-open').onclick=()=>{searchPages();search.showModal();input.focus()};document.getElementById('sh-search-close').onclick=()=>search.close();input.oninput=searchPages;search.addEventListener('click',e=>{if(e.target===search)search.close()});
for(const host of document.querySelectorAll('.sh-house-content')){
 const root=host.shadowRoot;if(!root)continue;
 root.querySelectorAll('.calculator').forEach(initCalculator);
 root.addEventListener('click',e=>{
  const video=e.target.closest('[data-video]');if(video){const frame=document.createElement('iframe');frame.src=video.dataset.video;frame.title=video.dataset.title;frame.allow='fullscreen; picture-in-picture';video.parentElement.replaceChildren(frame)}
  if(state.preview){const block=e.target.closest('[data-block]');if(block&&!e.target.closest('a,button,input,select'))parent.postMessage({type:'shori-select-block',id:block.dataset.block},location.origin)}
 });
}
if (state.preview) {
  import('./monetization.js').then(m=>m.insertAd(state.site.settings, state.pageId, state.preview, document.getElementById('sh-house-footer'))).catch(()=>{});
}
if(state.preview){
 const pill=document.createElement('div');pill.id='sh-preview';pill.textContent='VISTA PREVIA · Los cambios todavía no son públicos';document.body.append(pill);
 let timer;window.addEventListener('message',e=>{
  if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='shori-preview')return;
  try{const next=normalizeSite(e.data.site);if(e.data.page===state.pageId&&JSON.stringify(next)===JSON.stringify(state.site))return;
   clearTimeout(timer);timer=setTimeout(()=>location.replace(new URL('?preview=1#/'+e.data.page,state.house).href),350);
  }catch{}
 });
 parent.postMessage({type:'shori-preview-ready'},location.origin);
}
if(!state.preview)measure(state.pageId);
