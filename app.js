import {publicUrl,updateLinks} from './routes.js';
const skip=document.querySelector('.skip-link');
if(skip)skip.href=location.href.split('#')[0]+'#contenido';
const initialPage=document.documentElement.dataset.page||'inicio';
const guide=document.getElementById('sh-guide');
import {measure} from './analytics.js';
import {banquet,initBanquet} from './banquet.js?v=23';
import {tr,localize} from './language.js?v=1';
import {esc,safeUrl,normalizeSite,youtubeEmbed,DRAFT_KEY} from './core.js?v=imm1';
import {initImmunities} from './immunities.js?v=lang1';
import {initCalculator} from './calculator.js?v=lang1';
import {icon} from './icons.js?v=imm1';
import {renderBlock} from './blocks.js?v=imm1';
import {nativeToolForPage,nativeToolUrl} from './tool-config.js';
const anchor=(url,label,cls='')=>{const safe=safeUrl(url);return safe?`<a class="${cls}" href="${esc(safe)}" ${safe.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${label}</a>`:''};
const img=(url,alt,cls='',eager=false)=>{const src=safeUrl(url,{image:true});return src?`<img class="${cls}" src="${esc(src)}" alt="${esc(alt||'')}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`:''};
let data,activePage,toolCleanup=[];
const isPreview=new URLSearchParams(location.search).get('preview')==='1';
function navItem(n,page){if(n.children)return `<details><summary>${esc(n.label)}${icon('chevron')}</summary><div>${n.children.map(x=>navItem(x,page)).join('')}</div></details>`;return anchor(n.url,esc(n.label),n.url==='#/'+page?'active':'')}
function render(){
 toolCleanup.forEach(fn=>fn());toolCleanup=[];
 const hash=decodeURIComponent(location.hash.slice(1));const requested=hash.startsWith('/')?hash.slice(1):initialPage;
 if(!isPreview && hash.startsWith('/') && requested!==initialPage && !publicUrl(requested).includes('#/')){location.replace(publicUrl(requested));return;}
 activePage=data.pages.find(p=>p.id===requested);document.documentElement.style.setProperty('--accent',data.settings.accent);
 if(nativeToolForPage(activePage)){location.replace(nativeToolUrl(activePage.id,new URL('./',import.meta.url),isPreview));return;}
 const s=data.settings;const brand=`${img(s.logo,'','',true)}<span><strong>${esc(s.name)}</strong><small>${esc(s.tagline)}</small></span>`;
 document.title=(activePage?.id==='inicio'?'Tu universo MCOC':activePage?.title||'Página no encontrada')+' · '+s.name;
 document.querySelector('meta[name=description]').content=activePage?.description||s.tagline;
 const content=activePage?(activePage.id==='inicio'?'':`<div class="page-intro"><div class="container"><div class="breadcrumbs"><a href="#/inicio">Inicio</a> / ${esc(activePage.title)}</div><h1>${esc(activePage.title)}</h1><p>${esc(activePage.description)}</p></div></div>`)+(activePage.id==='banquete-2026'?banquet():'')+activePage.blocks.map(renderBlock).join(''):`<div class="error-box"><h1>No encontramos esa página.</h1><p>Puede que haya cambiado de nombre. Encontrarás las herramientas en el menú.</p><a class="btn" href="#/inicio">Volver al inicio</a></div>`;
 document.getElementById('app').innerHTML=`${s.notice?`<div class="announcement"><span>✦</span>${esc(s.notice)}</div>`:''}<header class="site-header"><div class="container header-inner"><a class="brand" href="#/inicio" aria-label="${esc(s.name)} · Inicio">${brand}</a><nav class="nav" id="site-nav" aria-label="Navegación principal">${data.navigation.map(n=>navItem(n,activePage?.id)).join('')}</nav><div class="header-actions"><button class="icon-btn" data-search aria-label="Buscar en la web">${icon('search')}</button><button class="icon-btn menu-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="site-nav" data-menu>${icon('menu')}</button></div></div></header><main id="contenido">${content}</main><footer class="site-footer"><div class="container"><div class="footer-main"><a class="brand" href="#/inicio">${brand}</a><p>${esc(s.footer)}</p><div class="footer-links">${anchor(s.youtube,'YouTube')}${anchor(s.contact,'Contacto')}${anchor(s.donate,'Apoya el proyecto')}<a href="./privacidad/">Privacidad y cookies</a></div></div><div class="footer-bottom"><p>© ${new Date().getFullYear()} ${esc(s.name)}. Comunidad independiente de fans.<br>Marvel Contest of Champions, sus personajes e imágenes pertenecen a sus respectivos titulares. Sin afiliación con Marvel o Kabam.</p><a href="./admin/">${icon('lock')}Administración</a></div></div></footer>${isPreview?'<div class="preview-pill">VISTA PREVIA · Los cambios todavía no son públicos</div>':''}`;
 if(!isPreview){
  updateLinks(document.getElementById('app'));
  if(activePage?.id===initialPage && guide){
   const main=document.getElementById('contenido');
   if(initialPage==='inicio' && main.querySelector('[data-block="herramientas"]'))main.querySelector('[data-block="herramientas"]').after(guide);
   else main.append(guide);
  }
 }
 localize();
 if(!isPreview)measure(activePage?.id);
 document.querySelectorAll('.bq').forEach(initBanquet);
 const tools = document.querySelector('#contenido [data-block="herramientas"]');
 const adAnchor = activePage?.id === 'inicio' ? (guide?.nextElementSibling || document.querySelector('.site-footer')) : document.querySelector('.site-footer');
 if ((isPreview || (s.adEnabled === true && activePage?.id==='inicio' && guide?.isConnected && tools && document.querySelector('#contenido .hero h1'))) && activePage && activePage.blocks.some(b=>!b.hidden)) {
  const pageId = activePage.id;
  import('./monetization.js').then(m=>m.insertAd(s,pageId,isPreview,adAnchor)).catch(()=>{});
 }
 document.querySelectorAll('.im-root').forEach(el=>{toolCleanup.push(initImmunities(el))});
 document.querySelectorAll('.calculator').forEach(el=>{toolCleanup.push(initCalculator(el))});
 document.querySelectorAll('img').forEach(el=>el.addEventListener('error',()=>{el.style.opacity='.15';el.alt=el.alt||'Imagen no disponible'},{once:true}));
 if(hash&&!hash.startsWith('/'))requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView());
}
function search(value=''){const q=value.toLocaleLowerCase('es');document.getElementById('search-results').innerHTML=data.pages.filter(p=>([p.title,p.description,tr(p.title),tr(p.description)].join(' ')).toLocaleLowerCase('es').includes(q)).map(p=>`<a class="search-result" href="#/${esc(p.id)}"><strong>${esc(p.title)}</strong><small>${esc(p.description)}</small></a>`).join('')||'<p class="empty">No hay resultados. Prueba con otra palabra.</p>';if(!isPreview)updateLinks(document.getElementById('search-results'))}
const dialog=document.getElementById('search-dialog');
document.addEventListener('click',e=>{
 const menu=e.target.closest('[data-menu]');if(menu){const open=document.getElementById('site-nav').classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')}
 if(e.target.closest('[data-search]')){search();dialog.showModal();document.getElementById('site-search').focus()}
 if(e.target.closest('[data-close-search],.search-result'))dialog.close();
 if(e.target===dialog)dialog.close();
 const video=e.target.closest('[data-video]');if(video){const frame=document.createElement('iframe');frame.src=video.dataset.video;frame.title=video.dataset.title;frame.allow='fullscreen; picture-in-picture';frame.referrerPolicy='strict-origin-when-cross-origin';video.parentElement.replaceChildren(frame)}
 const anchorEl=e.target.closest('a[href]');if(anchorEl?.getAttribute('href')?.startsWith('#')&&!anchorEl.getAttribute('href').startsWith('#/')){const target=anchorEl.getAttribute('href').slice(1);if(location.hash===anchorEl.getAttribute('href'))document.getElementById(target)?.scrollIntoView()}
 if(isPreview&&e.target.closest('[data-block]')&&!e.target.closest('a,button,input,select,iframe'))window.parent.postMessage({type:'shori-select-block',id:e.target.closest('[data-block]').dataset.block},location.origin);
});
document.getElementById('site-search').addEventListener('input',e=>search(e.target.value));
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();search();dialog.showModal();document.getElementById('site-search').focus()}});
window.addEventListener('hashchange',()=>{if(data){const hash=location.hash;if(hash.startsWith('#/')){render();window.scrollTo({top:0,behavior:'instant'})}else document.getElementById(hash.slice(1))?.scrollIntoView()}});
window.addEventListener('message',e=>{if(!isPreview||e.origin!==location.origin||e.source!==window.parent||e.data?.type!=='shori-preview')return;try{data=normalizeSite(e.data.site);const path='#/'+e.data.page;if(location.hash!==path)location.hash=path;else render()}catch{}});
try{const res=await fetch('./data/site.json',{cache:'no-store'});if(!res.ok)throw Error('No se pudo cargar el contenido.');data=normalizeSite(await res.json());if(isPreview){try{const draft=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');if(draft?.site)data=normalizeSite(draft.site)}catch{}}render();if(isPreview)window.parent.postMessage({type:'shori-preview-ready'},location.origin)}catch(e){if(guide?.isConnected){document.getElementById('tool-status').textContent='No se pudo cargar la parte interactiva. Recarga para volver a intentarlo.'}else{document.getElementById('app').innerHTML=`<div class="error-box"><h1>No hemos podido cargar la web.</h1><p>${esc(e.message)}</p><button class="btn" id="retry">Volver a intentar</button></div>`;document.getElementById('retry').onclick=()=>location.reload()}
}
