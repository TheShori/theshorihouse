// One public read per source. Never write to the Tier List's Firestore.
import {readFile, writeFile, rename} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';

const hub='https://mcochub.insaneskull.com/data/immunities.json';
const roster='https://firestore.googleapis.com/v1/projects/tier-list-nuevo/databases/(default)/documents/tierlist/main?mask.fieldPaths=characters';
const groups={Cientifico:'science',Habil:'skill',Tecnologico:'tech',Mistico:'mystic',Cosmico:'cosmic',Mutante:'mutant'};
const colors={'#00941D':'science','#DA1C19':'skill','#190BC8':'tech','#9A27D8':'mystic','#00BFFF':'cosmic','#E5C100':'mutant'};
const key=s=>s.toLowerCase().replaceAll('æ','ae').normalize('NFD').replace(/[^a-z0-9]/g,'');
const slug=s=>{if(typeof s!=='string'||!(/^[a-z0-9_-]{1,100}$/).test(s)) throw Error('Identificador no válido'); return s};
const label=s=>{if(typeof s!=='string'||!s.trim()||s.length>150)throw Error('Nombre no válido');return s.trim()};
async function download(url){
  for(let n=0;;n++){
    try{
      const response=await fetch(url,{signal:AbortSignal.timeout(30000)});
      if(!response.ok)throw Error('HTTP '+response.status);
      return await response.json();
    }catch(error){if(n>=2)throw error;await delay(2000*2**n)}
  }
}
export async function calculator(){
  return (await Promise.all(Object.values(groups).map(async group=>{
    const data=await readFile(new URL('../data/prestige/'+group+'.json',import.meta.url));
    return JSON.parse(data).map(c=>({...c,group}));
  }))).flat();
}
export function build(source,document,calc){
  const list=document.fields.characters.arrayValue.values.map(row=>{
    const f=row.mapValue.fields;
    const tags=Object.values(f.gameTags?.mapValue?.fields||{}).flatMap(t=>(t.arrayValue?.values||[]).map(v=>v.stringValue).filter(Boolean));
    return {name:label(f.name.stringValue),tier:f.tier?.stringValue,group:groups[f.clase?.stringValue],img:f.img?.stringValue,tags};
  });
  if(list.length<300||calc.length<300||source.immunities.length<40)throw Error('Catálogo incompleto');
  const tier=new Map(list.map(c=>[key(c.name),c]));
  // Prefer names over IDs. Ultron and Ultron (Classic) have different Kabam IDs.
  const names=new Map(calc.flatMap(c=>[c.name,c.en].map(n=>[key(n),c])));
  const ids=new Map(calc.map(c=>[key(c.id),c]));
  const people=Object.create(null),effects=Object.create(null);
  function add(raw){
    const id=slug(raw.slug??new URL(raw.url).pathname.split('/').pop());
    if(people[id])return id;
    const en=label(raw.name),k=key(en),s=key(id);
    const ch=names.get(k)||names.get(s)||ids.get(s);
    const t=tier.get(k)||tier.get(key(ch?.name||''))||tier.get(s);
    const group=t?.group||ch?.group||colors[raw.color]||'other';
    if(colors[raw.color]&&group!==colors[raw.color])throw Error('Revisar clase de '+id);
    const img=/^https:\/\/cocpit-cdn\.nyc3\.cdn\.digitaloceanspaces\.com\//.test(t?.img)?t.img:undefined;
    people[id]={name:t?.name||ch?.name||en,en,group,tier:t?.tier,tags:t?.tags,portrait:ch?.id,img,
      prestige:ch?.ranks?.['7']?.['5']?.[20]};
    return id;
  }
  let count=0,syn=0;
  for(const entry of source.immunities){
    const id=slug(entry.slug.replace(/-immunity$/,''));
    if(effects[id])throw Error('Efecto duplicado '+id);
    const base=entry.baseKit.map(add);
    const synergy=entry.synergy.map(c=>[add(c),c.partners.map(add)]);
    if(!base.length&&!synergy.length||synergy.some(([,p])=>!p.length))throw Error('Faltan datos de '+id);
    count+=base.length;syn+=synergy.length;
    effects[id]={en:label(entry.name).replace(/ Immunity$/i,''),base,synergy};
  }
  const all=Object.values(people);
  if(count<380||syn<40||all.filter(c=>c.tier).length<185||all.filter(c=>c.portrait).length<185)throw Error('Sincronización incompleta');
  return {checked:new Date().toISOString(),effects,people};
}
export function compare(next,previous){
  if(!previous)return;
  for(const [id,old] of Object.entries(previous.effects)){
    const row=next.effects[id];
    if(!row||row.base.length+row.synergy.length<(old.base.length+old.synergy.length)*.7)
      throw Error('Caída inesperada en '+id+'. Se conserva la última versión.');
  }
}
async function run(){
  const target=process.argv[2]||'data/immunities.json';
  const [source,document,calc]=await Promise.all([download(hub),download(roster),calculator()]);
  const result=build(source,document,calc);
  const old=await readFile(target,'utf8').catch(e=>{if(e.code!=='ENOENT')throw e});
  compare(result,old&&JSON.parse(old));
  await writeFile(target+'.tmp',JSON.stringify(result)+'\n');
  await rename(target+'.tmp',target);
  console.log(Object.keys(result.effects).length,'efectos y',Object.keys(result.people).length,'campeones incluidos los aliados');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await run();
