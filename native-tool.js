import {publicUrl} from './routes.js';
import {normalizeSite,DRAFT_KEY,esc} from './core.js?v=imm1';
import {nativeToolForPage} from './tool-config.js';
import {renderBlock} from './blocks.js';

const house=new URL('./',import.meta.url),params=new URLSearchParams(location.search);
const preview=params.get('preview')==='1',pageId=document.documentElement.dataset.page||params.get('page');
const houseLink=url=>!preview&&url?.startsWith('#/')?publicUrl(url.slice(2)):url?.startsWith('#/')?new URL((preview?'?preview=1':'')+url,house).href:new URL(url||'./',house).href;
const navItem=n=>n.children?`<details><summary>${esc(n.label)} <span aria-hidden="true">⌄</span></summary><div>${n.children.map(navItem).join('')}</div></details>`:`<a href="${esc(houseLink(n.url))}" ${n.url==='#/'+pageId?'aria-current="page"':''} ${n.url?.startsWith('http')?'target="_blank" rel="noopener"':''}>${esc(n.label)}</a>`;
function shadowBlocks(doc,blocks){
 const host=doc.createElement('div');host.className='sh-house-content';
 // Declarative shadow DOM keeps the editor's sections separate from the tools' CSS.
 const template=doc.createElement('template');template.setAttribute('shadowrootmode','open');
 template.innerHTML=`<link rel="stylesheet" href="${esc(new URL('styles.css',house).href)}"><style>:host{display:block;--accent:var(--house-accent,#b5f348);--bg:#101510;--panel:#192019;--panel2:#202820;--line:#303b2e;--text:#f4f6ed;--muted:#a3af9f;--display:'Barlow Condensed',Impact,sans-serif;--body:Manrope,Arial,sans-serif;color:var(--text);background:var(--bg);font-family:var(--body);font-size:16px}.section{padding:24px 0}.container{width:min(1240px,calc(100% - 32px))}</style>`+blocks.map(renderBlock).join('');
 for(const a of template.content.querySelectorAll('a[href]'))a.setAttribute('href',houseLink(a.getAttribute('href')));
 for(const img of template.content.querySelectorAll('img[src]'))img.setAttribute('src',new URL(img.getAttribute('src'),house).href);
 host.append(template);return host;
}
try{
 const response=await fetch(new URL('data/site.json',house),{cache:'no-store'});if(!response.ok)throw Error('No se pudo cargar el contenido de la web.');
 let site=normalizeSite(await response.json());
 if(preview){try{const draft=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');if(draft?.site)site=normalizeSite(draft.site)}catch{}}
 const page=site.pages.find(p=>p.id===pageId),tool=nativeToolForPage(page);
 if(!tool){location.replace(houseLink('#/'+(page?.id||'inicio')))}
 else{
  const response=await fetch(tool.source,{cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('La herramienta no está disponible en este momento.');
  const html=await response.text(),doc=new DOMParser().parseFromString(html,'text/html');
  if(!doc.querySelector('script'))throw Error('La herramienta no se ha recibido completa.');
  doc.querySelectorAll('base').forEach(el=>el.remove());
  const base=doc.createElement('base');base.href=tool.source;doc.head.prepend(base);
  for(const meta of document.querySelectorAll('link[rel=canonical],meta[name=description],meta[name=robots]'))doc.head.append(meta.cloneNode(true));
  doc.title=page.title+' · '+site.settings.name;
  doc.documentElement.dataset.houseTool=tool.kind;
  doc.documentElement.style.setProperty('--house-accent',site.settings.accent);
  // Source-relative scripts, images, CSV/JSON and updates keep using the live application.
  // This is a complete top-level document: no iframe, copied database or second viewport.
  const sheet=doc.createElement('link');sheet.rel='stylesheet';sheet.href=new URL('tool-shell.css',house).href;doc.head.append(sheet);
  const verification=document.querySelector('meta[name="google-adsense-account"]');
  if(verification)doc.head.append(verification.cloneNode(true));
  const adStyle=doc.createElement('link');adStyle.rel='stylesheet';adStyle.href=new URL('placements.css',house).href;doc.head.append(adStyle);
  const favicon=doc.createElement('link');favicon.rel='icon';favicon.href=new URL('assets/favicon.svg',house).href;doc.head.append(favicon);
  doc.querySelectorAll('link[rel=manifest]').forEach(el=>el.remove());
  const header=doc.createElement('div');header.id='sh-house-header';
  header.innerHTML=`${site.settings.notice?`<div class="sh-notice">${esc(site.settings.notice)}</div>`:''}<div class="sh-header-inner"><a class="sh-brand" href="${esc(houseLink('#/inicio'))}"><img src="${esc(new URL(site.settings.logo,house).href)}" alt=""><span><strong>${esc(site.settings.name)}</strong><small>${esc(site.settings.tagline)}</small></span></a><nav id="sh-house-nav" aria-label="Navegación principal">${site.navigation.map(navItem).join('')}</nav><button id="sh-search-open" aria-label="Buscar en la web">⌕</button><button id="sh-menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="sh-house-nav">☰</button></div>`;
  const search=doc.createElement('dialog');search.id='sh-search';search.setAttribute('aria-labelledby','sh-search-title');search.innerHTML='<div class="sh-search-head"><h2 id="sh-search-title">¿Qué estás buscando?</h2><button id="sh-search-close" aria-label="Cerrar buscador">×</button></div><input id="sh-search-input" type="search" aria-label="Buscar página" placeholder="Tier list, runas, prestigio…"><div id="sh-search-results"></div>';doc.body.append(search);
  const split=page.blocks.indexOf(tool.block);doc.body.prepend(shadowBlocks(doc,page.blocks.slice(0,split)));doc.body.prepend(header);
  doc.body.append(shadowBlocks(doc,page.blocks.slice(split+1)));
  const guide=document.getElementById('sh-guide')?.cloneNode(true);
  if(guide&&!preview){
   for(const a of guide.querySelectorAll('a'))a.href=new URL(a.getAttribute('href'),house).href;
   const box=shadowBlocks(doc,[]);
   box.querySelector('template').content.append(guide);
   doc.body.append(box);
  }
  const footer=doc.createElement('div');footer.id='sh-house-footer';footer.innerHTML=`<strong>${esc(site.settings.name)}</strong><p>${esc(site.settings.footer)}</p><div class="sh-footer-links"><a href="${esc(site.settings.youtube)}" target="_blank" rel="noopener">YouTube</a><a href="${esc(site.settings.contact)}" target="_blank" rel="noopener">Contacto</a><a href="${esc(site.settings.donate)}" target="_blank" rel="noopener">Apoya el proyecto</a><a href="${esc(new URL('privacidad/',house).href)}">Privacidad y cookies</a><a href="${esc(new URL('admin/',house).href)}">Administración</a></div><p>Comunidad independiente de fans. Marvel Contest of Champions, sus personajes e imágenes pertenecen a sus respectivos titulares. Sin afiliación con Marvel o Kabam.</p>`;doc.body.append(footer);
  if(tool.kind==='calendar'){
   const theme=doc.createElement('link');
   theme.rel='stylesheet';
   theme.href=new URL('calendar-house.css',house).href;
   doc.head.append(theme);
   const intro=doc.querySelector('main .intro');
   const title=intro?.querySelector('h1');
   const controls=doc.querySelector('body > header nav');
   if(title)title.textContent=page.title;
   if(intro && controls){
    const original=controls.parentElement;
    intro.append(controls);
    original.remove();
   }
   doc.querySelector('body > header .brand')?.remove();const sourceFooter=doc.querySelector('body > footer');if(sourceFooter)sourceFooter.hidden=true;
   for(const a of doc.querySelectorAll('a[href^="#"]'))a.href=location.href.split('#')[0]+a.getAttribute('href');
  }
  const state=doc.createElement('script');state.id='sh-house-state';state.type='application/json';state.textContent=JSON.stringify({site,pageId,preview,house:house.href}).replace(/</g,'\\u003c');doc.body.append(state);
  const shell=doc.createElement('script');shell.type='module';shell.src=new URL('tool-shell.js?v=guide1',house).href;doc.body.append(shell);
  document.open();document.write('<!doctype html>'+doc.documentElement.outerHTML);document.close();
 }
}catch(error){document.getElementById('tool-status').textContent=error.name==='TimeoutError'?'La herramienta está tardando en responder. Recarga la página para volver a intentarlo.':error.message;const retry=document.createElement('button');retry.className='btn';retry.textContent='Volver a intentar';retry.onclick=()=>location.reload();document.querySelector('main').append(retry)}
