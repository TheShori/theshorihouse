// Only these three first-party applications can run as native pages.
const TOOLS={
 'https://theshori.github.io/tierlistmcocnuevo/':'tiers',
 'https://theshori.github.io/calendario-mcoc/':'calendar',
 'https://theshori.github.io/prestigiomcoc/':'prestige'
};
export function nativeTool(url){
 try{const u=new URL(url);if(u.username||u.password||u.search||u.hash)return null;const source=u.href.replace(/\/?$/,'/');return TOOLS[source]?{source,kind:TOOLS[source]}:null}catch{return null}
}
export function nativeToolForPage(page){
 const blocks=page?.blocks?.filter(b=>!b.hidden&&b.type==='embed'&&nativeTool(b.url))||[];
 return blocks.length===1?{...nativeTool(blocks[0].url),block:blocks[0]}:null;
}
export function nativeToolUrl(page,base,preview=false){const url=new URL('./tool.html',base);url.searchParams.set('page',page);if(preview)url.searchParams.set('preview','1');return url.href}
