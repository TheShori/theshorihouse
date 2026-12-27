const root=new URL('./',import.meta.url);
const routes=new Set('inicio banquete-2026 tier-list calendario prestigio prestigio-calculadora inmunidades colectivos farmear-runas farmear-doomscrip gesta-mapa-8 catalogo-misiones sobre-theshori personajes-sin-7-estrellas costes-rango catalizadores-basicos catalizadores-alfa catalizadores-clase ascender-farmeo'.split(' '));
export function publicUrl(id){
 if(!routes.has(id))return new URL('#/'+id,root).href;
 const url=new URL(id==='inicio'?'./':id+'/',root);
 const lang=new URLSearchParams(location.search).get('lang');
 if(lang)url.searchParams.set('lang',lang);
 return url.href;
}
export function updateLinks(node){
 for(const a of node.querySelectorAll('a[href^="#"]')){
  const fragment=a.getAttribute('href');
  a.href=fragment.startsWith('#/')?publicUrl(fragment.slice(2)):location.href.split('#')[0]+fragment;
 }
}
