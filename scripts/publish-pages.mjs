import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {guides} from './guides.mjs';
import {normalizeSite,esc} from '../core.js';
import {nativeToolForPage} from '../tool-config.js';
import {events,rewards} from '../banquet-data.js';
const site=normalizeSite(JSON.parse(read('data/site.json')));
const origin='https://www.theshorihouse.com/';
const shell=read('scripts/shell.txt','utf8');
const path=id=>id==='inicio'?'./':'./'+id+'/';
const link=id=>`<a href="${path(id)}">${esc(site.pages.find(p=>p.id===id).title)}</a>`;
const nav=site.pages.map(p=>link(p.id)).join(' · ');
const pages=site.pages.filter(p=>guides[p.id]);
for(const page of pages){
 const {id}=page;
 const [heading,advice,example,related]=guides[id];
 const native=nativeToolForPage(page);
 const title=id==='inicio'?'Guías y herramientas de Marvel Contest of Champions':page.title;
 const canonical=new URL(path(id),origin).href;
 const reading=id==='inicio'?'<h3 style="margin-top:24px">Guías para tu próxima decisión</h3><ul style="padding-left:20px;color:#b5f348">'+['prestigio-calculadora','banquete-2026','inmunidades','farmear-runas'].map(key=>'<li style="margin:8px 0"><a href="'+path(key)+'">'+esc(guides[key][0])+'</a></li>').join('')+'</ul>':'';
 const article=`<article id="sh-guide" class="container" lang="es" style="max-width:900px;margin:32px auto;padding:24px;border:1px solid #394732;border-radius:16px;background:#192019;color:#f4f6ed;line-height:1.65">
 <div style="font-size:12px;letter-spacing:.12em;font-weight:800;color:#b5f348">THESHORI MCOC · GUÍA EN ESPAÑOL</div>
 <h2 style="font-size:clamp(22px,4vw,32px);line-height:1.2;margin:12px 0">${esc(heading)}</h2>
 <p>${esc(advice)}</p><p style="margin:16px 0;color:#d4dfce">${esc(example)}</p>
 <div style="color:#b5f348;font-weight:700">Ver también · ${link(related)} ↗</div>${reading}</article>`;
 const extra=id==='banquete-2026'?'<h2>Hitos de Reino · mínimo personal, meta común y premios</h2><ol>'+events[3].map(([min,total,loot])=>`<li>${min.toLocaleString('de-DE')} / ${total.toLocaleString('de-DE')} · ${loot.map(([i,n])=>n+' × '+esc(rewards[i][0])).join(' · ')}</li>`).join('')+'</ol>':'';
 const body=`<div id="app"><main class="container" style="padding:32px 0"><a class="eyebrow" href="./">THESHORI’S HOUSE</a><h1>${esc(title)}</h1><p>${esc(page.description)}</p>${article}${extra}<nav style="line-height:2;color:#b5f348">${nav}</nav><p id="tool-status" role="status"></p><footer><a href="./privacidad/">Privacidad y cookies</a> · <a href="./sobre-theshori/">Sobre TheShori</a> · <a href="${esc(site.settings.contact)}">Contacto</a></footer></main></div>`;
 const html=shell.replace('<html lang="es">','<html lang="es" data-page="'+id+'">')
 .replace('<meta charset="utf-8">','<meta charset="utf-8"><base href="'+(id==='inicio'?'./':'../')+'"><link rel="canonical" href="'+canonical+'">')
 .replace(/<title>.*?<\/title>/,'<title>'+esc(title)+' · TheShori MCOC</title>')
 .replace(/<meta name="description"[^>]+>/,'<meta name="description" content="'+esc(heading+' '+advice.split('. ')[0])+'.">')
 .replace(/<div id="app">.*?<\/noscript>/,()=>body)
 .replace(/app\.js\?v=\w+/,native?'native-tool.js?v=guide1':id==='banquete-2026'?'app.js?v=realm16':'app.js?v=guide1');
 mkdirSync(id,{recursive:true});
 write(id+'/index.html',id==='inicio'?html.replace('<base href="./">','<base href="../">'):html);
 if(id==='inicio')write('index.html',html);
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...pages.map(p=>path(p.id)),'./privacidad/'].map(p=>'<url><loc>'+new URL(p,origin).href+'</loc></url>').join('\n')+'\n</urlset>\n');
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n');
