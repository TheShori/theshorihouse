import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PUBLISHER, adWarning, getSlot} from '../monetization.js';

const enabled = {adSlot:'0123456789',adEnabled:true,adConsent:true,adApproved:true};
const read = p => readFile(new URL('../'+p,import.meta.url),'utf8');

test('AdSense verifica al mismo editor en la portada y en ads.txt', async () => {
  const index = await read('index.html');
  assert.match(PUBLISHER,/^ca-pub-\d{16}$/);
  assert.ok(index.includes('name="google-adsense-account" content="'+PUBLISHER+'"'));
  assert.equal((await read('ads.txt')).trim(),'google.com, '+PUBLISHER.slice(3)+', DIRECT, f08c47fec0942fa0');
  assert.doesNotMatch(index+await read('admin/index.html')+await read('privacidad/index.html'), /adsbygoogle|googlesyndication/);
});

test('El sitio sigue sin solicitar anuncios si faltan revisión, CMP, permiso o bloque válido',()=>{
  for (const key of ['adSlot','adEnabled','adConsent','adApproved']) {
    assert.equal(getSlot({...enabled,[key]:undefined},'inicio'),null);
    assert.equal(getSlot({...enabled,[key]:'false'},'tier-list'),null);
  }
  assert.equal(getSlot({},'inicio'),null);
  for (const value of ['<script>',PUBLISHER,'0',' ',123,{},'4567"']) {
    assert.ok(adWarning({...enabled,adSlot:value}));
  }
});
test('Las ubicaciones se controlan por separado y las hojas incrustadas quedan fuera',async()=>{
  const all=JSON.parse(await read('data/site.json')).pages;
  const config={...enabled,adToolSlot:'9876543210'};
  assert.deepEqual(all.filter(p=>getSlot(config,p.id)).map(p=>p.id).sort(),
    ['calendario','inicio','prestigio','prestigio-calculadora','tier-list']);
  assert.equal(getSlot(config,'inicio'),enabled.adSlot);
  assert.equal(getSlot(config,'prestigio'),config.adToolSlot);
  assert.equal(getSlot(enabled,'tier-list'),enabled.adSlot);
  assert.equal(getSlot({...config,adHome:false},'inicio'),null);
  assert.equal(getSlot({...config,adTools:false},'calendario'),null);
  assert.equal(getSlot({...config,adEnabled:false},'inicio'),null);
});

function browser(t, blocked=false) {
  const scripts=[], current=[], calls=[];
  const tag = name => ({name,dataset:{},style:{},children:[],clientWidth:320,
    setAttribute(){},append(child){this.children.push(child)},remove(){current.splice(current.indexOf(this),1)}});
  const anchor = {isConnected:true,before(x){current.push(x)}};
  const page = {adsbygoogle:calls};page.top=page.self=page;
  const values = {
    window:page,location:{origin:'https://www.theshorihouse.com',pathname:'/',search:''},
    document:{getElementById:id=>current.find(x=>x.id===id),createElement:tag,
      head:{append(s){scripts.push(s);queueMicrotask(()=>blocked?s.onerror():s.onload())}}},
    MutationObserver:class {constructor(cb){this.cb=cb} observe(unit){unit.changed=this.cb} disconnect(){}}
  };
  for (const [k,v] of Object.entries(values)) {
    const old=Object.getOwnPropertyDescriptor(globalThis,k);
    Object.defineProperty(globalThis,k,{value:v,configurable:true});
    t.after(()=>{if(old)Object.defineProperty(globalThis,k,old);else delete globalThis[k]});
  }
  return {anchor,current,calls,scripts,page};
}
test('Vista previa, administrador, iframe y dominio ajeno no cargan anuncios',async t=>{
  const {insertAd}=await import('../monetization.js?preview');
  const {anchor,scripts,current,page}=browser(t);
  await insertAd(enabled,'inicio',true,anchor);
  assert.equal(current[0].children[1].name,'div');
  current.length=0;
  location.pathname='/admin/';await insertAd(enabled,'inicio',false,anchor);
  location.pathname='/';page.top={};await insertAd(enabled,'inicio',false,anchor);
  page.top=page;location.origin='https://example.net';await insertAd(enabled,'inicio',false,anchor);
  assert.equal(scripts.length,0);assert.equal(current.length,0);
});
test('Una sola carga, sin duplicados al renderizar y sin hueco si Google no sirve anuncio',async t=>{
  const {insertAd}=await import('../monetization.js?active');
  const {anchor,scripts,current,calls}=browser(t);
  await Promise.all([insertAd(enabled,'inicio',false,anchor),insertAd(enabled,'inicio',false,anchor)]);
  assert.equal(scripts.length,1);assert.equal(calls.length,1);assert.equal(current.length,1);
  assert.equal(new URL(scripts[0].src).searchParams.get('client'),PUBLISHER);
  const unit=current[0].children[1];
  assert.equal(unit.dataset.adSlot,enabled.adSlot);
  assert.equal(unit.dataset.adClient,PUBLISHER);
  assert.equal(unit.dataset.adFormat,'auto');
  assert.equal(unit.dataset.fullWidthResponsive,'true');
  assert.equal(unit.style.display,'block');
  assert.equal(scripts[0].async,true);
  assert.equal(scripts[0].crossOrigin,'anonymous');
  unit.dataset.adStatus='unfilled';unit.changed();
  assert.equal(current.length,0);
});
test('Si la red falla o cambia la sección, el contenido se mantiene sin huecos',async t=>{
  const {insertAd}=await import('../monetization.js?offline');
  const {anchor,current,calls}=browser(t,true);
  await insertAd(enabled,'inicio',false,anchor);
  assert.equal(calls.length,0);assert.equal(current.length,0);
  anchor.isConnected=false;
  await insertAd(enabled,'inicio',false,anchor);
  assert.equal(current.length,0);
});
test('La publicidad real queda fuera de las herramientas incluso con el bloque configurado',async t=>{
 const {insertAd}=await import('../monetization.js?guard');
 const {anchor,scripts,current}=browser(t);
 for(const id of ['prestigio','tier-list','calendario','prestigio-calculadora']){
  for(const path of ['/tool.html','/'+id+'/','/']){
   location.pathname=path;
   await insertAd(enabled,id,false,anchor);
  }
 }
 assert.equal(scripts.length,0);
 assert.equal(current.length,0);
});
