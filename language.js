const languages={es:'Español',en:'English',pt:'Português',fr:'Français',de:'Deutsch',it:'Italiano'};
const supported=k=>Object.hasOwn(languages,k);
const storageKey='shori-language-v1';
const countries={
 es:'ES MX AR BO CL CO CR CU DO EC GQ GT HN NI PA PE PR PY SV UY VE'.split(' '),
 pt:'PT BR AO MZ CV GW ST TL'.split(' '),
 fr:'FR MC GF RE GP MQ NC PF PM YT SN CI ML BF GA NE BJ TG CD CG'.split(' '),
 de:['DE','AT','LI'],it:['IT','SM','VA'],
 en:'US GB AU NZ IE IN PH NG ZA JM TT BZ KE GH SG PK'.split(' ')
};
const mixed={CA:['en','fr'],BE:['fr','de','en'],CH:['de','fr','it'],LU:['fr','de'],CM:['fr','en'],HT:['fr'],MU:['en','fr']};
export function detect(zone,preferences=[]){
 const options=preferences.map(s=>s.toLowerCase().split(/[-_]/)[0]).filter(supported);
 let country=zones[zone];
 if(!country)for(const tag of preferences){
   try{country=new Intl.Locale(tag).region;if(country)break}catch{}
 }
 if(Object.hasOwn(mixed,country))return options.find(k=>mixed[country].includes(k))||mixed[country][0];
 return Object.keys(countries).find(k=>countries[k].includes(country))||options[0]||'en';
}
const zones={"Europe/Andorra":"AD","Asia/Dubai":"AE","Asia/Kabul":"AF","America/Antigua":"AG","America/Anguilla":"AI","Europe/Tirane":"AL","Asia/Yerevan":"AM","Africa/Luanda":"AO","Antarctica/McMurdo":"AQ","Antarctica/Casey":"AQ","Antarctica/Davis":"AQ","Antarctica/DumontDUrville":"AQ","Antarctica/Mawson":"AQ","Antarctica/Palmer":"AQ","Antarctica/Rothera":"AQ","Antarctica/Syowa":"AQ","Antarctica/Troll":"AQ","Antarctica/Vostok":"AQ","America/Argentina/Buenos_Aires":"AR","America/Argentina/Cordoba":"AR","America/Argentina/Salta":"AR","America/Argentina/Jujuy":"AR","America/Argentina/Tucuman":"AR","America/Argentina/Catamarca":"AR","America/Argentina/La_Rioja":"AR","America/Argentina/San_Juan":"AR","America/Argentina/Mendoza":"AR","America/Argentina/San_Luis":"AR","America/Argentina/Rio_Gallegos":"AR","America/Argentina/Ushuaia":"AR","Pacific/Pago_Pago":"AS","Europe/Vienna":"AT","Australia/Lord_Howe":"AU","Antarctica/Macquarie":"AU","Australia/Hobart":"AU","Australia/Melbourne":"AU","Australia/Sydney":"AU","Australia/Broken_Hill":"AU","Australia/Brisbane":"AU","Australia/Lindeman":"AU","Australia/Adelaide":"AU","Australia/Darwin":"AU","Australia/Perth":"AU","Australia/Eucla":"AU","America/Aruba":"AW","Europe/Mariehamn":"AX","Asia/Baku":"AZ","Europe/Sarajevo":"BA","America/Barbados":"BB","Asia/Dhaka":"BD","Europe/Brussels":"BE","Africa/Ouagadougou":"BF","Europe/Sofia":"BG","Asia/Bahrain":"BH","Africa/Bujumbura":"BI","Africa/Porto-Novo":"BJ","America/St_Barthelemy":"BL","Atlantic/Bermuda":"BM","Asia/Brunei":"BN","America/La_Paz":"BO","America/Kralendijk":"BQ","America/Noronha":"BR","America/Belem":"BR","America/Fortaleza":"BR","America/Recife":"BR","America/Araguaina":"BR","America/Maceio":"BR","America/Bahia":"BR","America/Sao_Paulo":"BR","America/Campo_Grande":"BR","America/Cuiaba":"BR","America/Santarem":"BR","America/Porto_Velho":"BR","America/Boa_Vista":"BR","America/Manaus":"BR","America/Eirunepe":"BR","America/Rio_Branco":"BR","America/Nassau":"BS","Asia/Thimphu":"BT","Africa/Gaborone":"BW","Europe/Minsk":"BY","America/Belize":"BZ","America/St_Johns":"CA","America/Halifax":"CA","America/Glace_Bay":"CA","America/Moncton":"CA","America/Goose_Bay":"CA","America/Blanc-Sablon":"CA","America/Toronto":"CA","America/Iqaluit":"CA","America/Atikokan":"CA","America/Winnipeg":"CA","America/Resolute":"CA","America/Rankin_Inlet":"CA","America/Regina":"CA","America/Swift_Current":"CA","America/Edmonton":"CA","America/Cambridge_Bay":"CA","America/Inuvik":"CA","America/Vancouver":"CA","America/Creston":"CA","America/Dawson_Creek":"CA","America/Fort_Nelson":"CA","America/Whitehorse":"CA","America/Dawson":"CA","Indian/Cocos":"CC","Africa/Kinshasa":"CD","Africa/Lubumbashi":"CD","Africa/Bangui":"CF","Africa/Brazzaville":"CG","Europe/Zurich":"CH","Africa/Abidjan":"CI","Pacific/Rarotonga":"CK","America/Santiago":"CL","America/Coyhaique":"CL","America/Punta_Arenas":"CL","Pacific/Easter":"CL","Africa/Douala":"CM","Asia/Shanghai":"CN","Asia/Urumqi":"CN","America/Bogota":"CO","America/Costa_Rica":"CR","America/Havana":"CU","Atlantic/Cape_Verde":"CV","America/Curacao":"CW","Indian/Christmas":"CX","Asia/Nicosia":"CY","Asia/Famagusta":"CY","Europe/Prague":"CZ","Europe/Berlin":"DE","Europe/Busingen":"DE","Africa/Djibouti":"DJ","Europe/Copenhagen":"DK","America/Dominica":"DM","America/Santo_Domingo":"DO","Africa/Algiers":"DZ","America/Guayaquil":"EC","Pacific/Galapagos":"EC","Europe/Tallinn":"EE","Africa/Cairo":"EG","Africa/El_Aaiun":"EH","Africa/Asmara":"ER","Europe/Madrid":"ES","Africa/Ceuta":"ES","Atlantic/Canary":"ES","Africa/Addis_Ababa":"ET","Europe/Helsinki":"FI","Pacific/Fiji":"FJ","Atlantic/Stanley":"FK","Pacific/Chuuk":"FM","Pacific/Pohnpei":"FM","Pacific/Kosrae":"FM","Atlantic/Faroe":"FO","Europe/Paris":"FR","Africa/Libreville":"GA","Europe/London":"GB","America/Grenada":"GD","Asia/Tbilisi":"GE","America/Cayenne":"GF","Europe/Guernsey":"GG","Africa/Accra":"GH","Europe/Gibraltar":"GI","America/Nuuk":"GL","America/Danmarkshavn":"GL","America/Scoresbysund":"GL","America/Thule":"GL","Africa/Banjul":"GM","Africa/Conakry":"GN","America/Guadeloupe":"GP","Africa/Malabo":"GQ","Europe/Athens":"GR","Atlantic/South_Georgia":"GS","America/Guatemala":"GT","Pacific/Guam":"GU","Africa/Bissau":"GW","America/Guyana":"GY","Asia/Hong_Kong":"HK","America/Tegucigalpa":"HN","Europe/Zagreb":"HR","America/Port-au-Prince":"HT","Europe/Budapest":"HU","Asia/Jakarta":"ID","Asia/Pontianak":"ID","Asia/Makassar":"ID","Asia/Jayapura":"ID","Europe/Dublin":"IE","Asia/Jerusalem":"IL","Europe/Isle_of_Man":"IM","Asia/Kolkata":"IN","Indian/Chagos":"IO","Asia/Baghdad":"IQ","Asia/Tehran":"IR","Atlantic/Reykjavik":"IS","Europe/Rome":"IT","Europe/Jersey":"JE","America/Jamaica":"JM","Asia/Amman":"JO","Asia/Tokyo":"JP","Africa/Nairobi":"KE","Asia/Bishkek":"KG","Asia/Phnom_Penh":"KH","Pacific/Tarawa":"KI","Pacific/Kanton":"KI","Pacific/Kiritimati":"KI","Indian/Comoro":"KM","America/St_Kitts":"KN","Asia/Pyongyang":"KP","Asia/Seoul":"KR","Asia/Kuwait":"KW","America/Cayman":"KY","Asia/Almaty":"KZ","Asia/Qyzylorda":"KZ","Asia/Qostanay":"KZ","Asia/Aqtobe":"KZ","Asia/Aqtau":"KZ","Asia/Atyrau":"KZ","Asia/Oral":"KZ","Asia/Vientiane":"LA","Asia/Beirut":"LB","America/St_Lucia":"LC","Europe/Vaduz":"LI","Asia/Colombo":"LK","Africa/Monrovia":"LR","Africa/Maseru":"LS","Europe/Vilnius":"LT","Europe/Luxembourg":"LU","Europe/Riga":"LV","Africa/Tripoli":"LY","Africa/Casablanca":"MA","Europe/Monaco":"MC","Europe/Chisinau":"MD","Europe/Podgorica":"ME","America/Marigot":"MF","Indian/Antananarivo":"MG","Pacific/Majuro":"MH","Pacific/Kwajalein":"MH","Europe/Skopje":"MK","Africa/Bamako":"ML","Asia/Yangon":"MM","Asia/Ulaanbaatar":"MN","Asia/Hovd":"MN","Asia/Macau":"MO","Pacific/Saipan":"MP","America/Martinique":"MQ","Africa/Nouakchott":"MR","America/Montserrat":"MS","Europe/Malta":"MT","Indian/Mauritius":"MU","Indian/Maldives":"MV","Africa/Blantyre":"MW","America/Mexico_City":"MX","America/Cancun":"MX","America/Merida":"MX","America/Monterrey":"MX","America/Matamoros":"MX","America/Chihuahua":"MX","America/Ciudad_Juarez":"MX","America/Ojinaga":"MX","America/Mazatlan":"MX","America/Bahia_Banderas":"MX","America/Hermosillo":"MX","America/Tijuana":"MX","Asia/Kuala_Lumpur":"MY","Asia/Kuching":"MY","Africa/Maputo":"MZ","Africa/Windhoek":"NA","Pacific/Noumea":"NC","Africa/Niamey":"NE","Pacific/Norfolk":"NF","Africa/Lagos":"NG","America/Managua":"NI","Europe/Amsterdam":"NL","Europe/Oslo":"NO","Asia/Kathmandu":"NP","Pacific/Nauru":"NR","Pacific/Niue":"NU","Pacific/Auckland":"NZ","Pacific/Chatham":"NZ","Asia/Muscat":"OM","America/Panama":"PA","America/Lima":"PE","Pacific/Tahiti":"PF","Pacific/Marquesas":"PF","Pacific/Gambier":"PF","Pacific/Port_Moresby":"PG","Pacific/Bougainville":"PG","Asia/Manila":"PH","Asia/Karachi":"PK","Europe/Warsaw":"PL","America/Miquelon":"PM","Pacific/Pitcairn":"PN","America/Puerto_Rico":"PR","Asia/Gaza":"PS","Asia/Hebron":"PS","Europe/Lisbon":"PT","Atlantic/Madeira":"PT","Atlantic/Azores":"PT","Pacific/Palau":"PW","America/Asuncion":"PY","Asia/Qatar":"QA","Indian/Reunion":"RE","Europe/Bucharest":"RO","Europe/Belgrade":"RS","Europe/Kaliningrad":"RU","Europe/Moscow":"RU","Europe/Kirov":"RU","Europe/Volgograd":"RU","Europe/Astrakhan":"RU","Europe/Saratov":"RU","Europe/Ulyanovsk":"RU","Europe/Samara":"RU","Asia/Yekaterinburg":"RU","Asia/Omsk":"RU","Asia/Novosibirsk":"RU","Asia/Barnaul":"RU","Asia/Tomsk":"RU","Asia/Novokuznetsk":"RU","Asia/Krasnoyarsk":"RU","Asia/Irkutsk":"RU","Asia/Chita":"RU","Asia/Yakutsk":"RU","Asia/Khandyga":"RU","Asia/Vladivostok":"RU","Asia/Ust-Nera":"RU","Asia/Magadan":"RU","Asia/Sakhalin":"RU","Asia/Srednekolymsk":"RU","Asia/Kamchatka":"RU","Asia/Anadyr":"RU","Europe/Simferopol":"UA","Europe/Kyiv":"UA","Africa/Kigali":"RW","Asia/Riyadh":"SA","Pacific/Guadalcanal":"SB","Indian/Mahe":"SC","Africa/Khartoum":"SD","Europe/Stockholm":"SE","Asia/Singapore":"SG","Atlantic/St_Helena":"SH","Europe/Ljubljana":"SI","Arctic/Longyearbyen":"SJ","Europe/Bratislava":"SK","Africa/Freetown":"SL","Europe/San_Marino":"SM","Africa/Dakar":"SN","Africa/Mogadishu":"SO","America/Paramaribo":"SR","Africa/Juba":"SS","Africa/Sao_Tome":"ST","America/El_Salvador":"SV","America/Lower_Princes":"SX","Asia/Damascus":"SY","Africa/Mbabane":"SZ","America/Grand_Turk":"TC","Africa/Ndjamena":"TD","Indian/Kerguelen":"TF","Africa/Lome":"TG","Asia/Bangkok":"TH","Asia/Dushanbe":"TJ","Pacific/Fakaofo":"TK","Asia/Dili":"TL","Asia/Ashgabat":"TM","Africa/Tunis":"TN","Pacific/Tongatapu":"TO","Europe/Istanbul":"TR","America/Port_of_Spain":"TT","Pacific/Funafuti":"TV","Asia/Taipei":"TW","Africa/Dar_es_Salaam":"TZ","Africa/Kampala":"UG","Pacific/Midway":"UM","Pacific/Wake":"UM","America/New_York":"US","America/Detroit":"US","America/Kentucky/Louisville":"US","America/Kentucky/Monticello":"US","America/Indiana/Indianapolis":"US","America/Indiana/Vincennes":"US","America/Indiana/Winamac":"US","America/Indiana/Marengo":"US","America/Indiana/Petersburg":"US","America/Indiana/Vevay":"US","America/Chicago":"US","America/Indiana/Tell_City":"US","America/Indiana/Knox":"US","America/Menominee":"US","America/North_Dakota/Center":"US","America/North_Dakota/New_Salem":"US","America/North_Dakota/Beulah":"US","America/Denver":"US","America/Boise":"US","America/Phoenix":"US","America/Los_Angeles":"US","America/Anchorage":"US","America/Juneau":"US","America/Sitka":"US","America/Metlakatla":"US","America/Yakutat":"US","America/Nome":"US","America/Adak":"US","Pacific/Honolulu":"US","America/Montevideo":"UY","Asia/Samarkand":"UZ","Asia/Tashkent":"UZ","Europe/Vatican":"VA","America/St_Vincent":"VC","America/Caracas":"VE","America/Tortola":"VG","America/St_Thomas":"VI","Asia/Ho_Chi_Minh":"VN","Pacific/Efate":"VU","Pacific/Wallis":"WF","Pacific/Apia":"WS","Asia/Aden":"YE","Indian/Mayotte":"YT","Africa/Johannesburg":"ZA","Africa/Lusaka":"ZM","Africa/Harare":"ZW","Europe/Kiev":"UA","Asia/Calcutta":"IN","America/Buenos_Aires":"AR","America/Cordoba":"AR","America/Mendoza":"AR","America/Godthab":"GL","Pacific/Johnston":"US","Brazil/East":"BR","Canada/Eastern":"CA","US/Eastern":"US","US/Pacific":"US"};
let language='es',dictionary={},chosen='auto';
const exact=k=>Object.hasOwn(dictionary,k)?dictionary[k]:k;
const months='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre lunes martes miércoles jueves viernes sábado domingo'.split(' ');
export function tr(value){
 if(!value||language==='es')return value;
 const key=value.trim().replace(/\s+/g,' ');
 if(!key)return value;
 let result=exact(key);
 if(result===key){
   const parts=key.match(/^([^\p{L}\d]*)(.+?)(\s*[↗×→:]?)$/u);
   if(parts)result=parts[1]+exact(parts[2])+parts[3];
 }
 if(result===key){
   result=key.replace(/^(\d+(?: \/ 30)? )((?:campeones|campeón|efectos|efecto|con sinergia|eventos)\b)/u,(_,n,w)=>n+exact(w))
     .replace(/^Ver los (\d+) efectos$/,(_,n)=>exact('Ver los')+' '+n+' '+exact('efectos'))
     .replace(/^(Mi equipo|Última comprobación|Actualizado|Horario|Clase|Quitar|Cambiar|Copia de respaldo|Datos pendientes de actualizar)(?= ·|:| )/u,w=>exact(w))
     .replace(/^(Prestigio 7★ R5 · Sig\. 200 · Sin ascensión)(.*)$/,(_,w,n)=>exact(w)+n)
     .replace(/^(\d+) de (\d+) eventos/,(_,n,t)=>n+' / '+t+' '+exact('eventos'))
     .replace(/^(.*) · TheShori(['’]s House)$/,(_,title,end)=>exact(title)+' · TheShori'+end);
   if(key.startsWith('©'))result=result.replace('Comunidad independiente de fans.',exact('Comunidad independiente de fans.'));
   result=result.replace(/\b(\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic)\b/g,(_,d,m)=>{
     const month='ene feb mar abr may jun jul ago sep oct nov dic'.split(' ').indexOf(m.slice(0,3));
     return new Intl.DateTimeFormat(language,{day:'numeric',month:'short'}).format(new Date(2024,month,Number(d)));
   });
   if(result.includes(' · '))result=result.split(' · ').map(s=>exact(s)).join(' · ');
   if(/^Clase:|^Tier:/.test(key))result=result.replace(/: ([^|]+?)(?= \||$)/g,(_,v)=>': '+exact(v));
   if(/\d+ días/.test(key))result=result.replace('días',exact('días'));
   if(/\d/.test(key)&&months.some(m=>key.includes(m)))result=result.replace(/\b[a-záéíóú]+\b/gu,m=>months.includes(m)?exact(m):m==='de'?'':m).replace(/ +/g,' ');
 }
 return result===key?value:value.replace(value.trim(),()=>result);
}
const observed=new WeakSet();
function translate(root){
 if(language==='es'||!root||observed.has(root))return;
 observed.add(root);
 const skip='script,style,svg,noscript,textarea,[contenteditable],.sh-language,.char-card,#detailName,#charName,.pi-name strong,.pc-name b,#formModal,#tagsManagerModal,#analyticsModal,[translate="no"],iframe';
 const attributes=['placeholder','aria-label','alt','title'];
 const done=new WeakMap();
 function visit(node){
  if(node.nodeType===3){
   if(!node.parentElement||node.parentElement.closest(skip)||done.get(node)===node.data)return;
   const el=node.parentElement;
   const weekday=el.parentElement?.matches('.weekdays')&&/^[LMXJVSD]$/.test(node.data.trim());
   const val=weekday?new Intl.DateTimeFormat(language,{weekday:'narrow'}).format(new Date(2024,0,1+Array.from(el.parentElement.children).indexOf(el))):tr(node.data);
   if(val!==node.data){done.set(node,val);node.data=val}
  }else if(node.nodeType===1){
   if(node.matches(skip))return;
   for(const name of attributes)if(node.hasAttribute(name)){
    const old=node.getAttribute(name),v=tr(old);
    if(old!==v)node.setAttribute(name,v);
   }
   if(node.dataset.label)node.dataset.label=tr(node.dataset.label);
   if(node.matches('option:not([value])'))node.value=node.value;
  }
 }
 function scan(n){
  visit(n);
  if(n.nodeType===3)return;
  const walk=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:el=>el.matches?.(skip)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  while(walk.nextNode())visit(walk.currentNode);
 }
 scan(root);
 new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='childList')record.addedNodes.forEach(n=>{if(n.isConnected)scan(n)});
   else visit(record.target);
  }
 }).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
}
export function localize(root=document){
 if(typeof document==='undefined'||new URLSearchParams(location.search).get('preview')==='1')return;
 const header=document.querySelector('#sh-house-header,.site-header,main>header');
 if(!header||document.querySelector('.sh-language'))return;
 const notice=document.querySelector('.announcement,.sh-notice');
 const bar=document.createElement('div');bar.className='sh-language-bar';
 (notice||header).before(bar);
 if(notice)bar.append(notice);
 const box=document.createElement('label');box.className='sh-language';box.translate=false;
 const auto={es:'Automático',fr:'Automatique',en:'Automatic',de:'Automatisch',pt:'Automático',it:'Automatico'}[language];
 const name={es:'Idioma',en:'Language',fr:'Langue',de:'Sprache',it:'Lingua',pt:'Idioma'}[language];
 box.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2q-9 10 0 20 9-10 0-20Z"/></svg><select></select>';
 const select=box.querySelector('select');
 select.setAttribute('aria-label',name);
 select.add(new Option(auto+' · '+languages[language],'auto'));
 for(const [code,label] of Object.entries(languages))select.add(new Option(label,code));
 select.value=chosen;
 select.addEventListener('change',()=>{
   const url=new URL(location.href);
   try{
     if(select.value==='auto')localStorage.removeItem(storageKey);else localStorage.setItem(storageKey,select.value);
     url.searchParams.delete('lang');
   }catch{url.searchParams.set('lang',select.value)}
   if(url.href===location.href)location.reload();else location.replace(url.href);
 });
 bar.append(box);
 document.documentElement.lang=language;
 translate(root);
 document.querySelectorAll('.sh-house-content').forEach(el=>translate(el.shadowRoot));
}
if(typeof document!=='undefined'){
 const params=new URLSearchParams(location.search);
 if(params.get('preview')!=='1'){
  let saved;try{saved=localStorage.getItem(storageKey)}catch{}
  const requested=params.get('lang')||saved;
  if(supported(requested))chosen=requested;
  language=chosen==='auto'?detect(Intl.DateTimeFormat().resolvedOptions().timeZone,navigator.languages||[navigator.language]):chosen;
  if(language!=='es'){
   try{
    const reply=await fetch(new URL('./locales/'+language+'.json?v=1',import.meta.url),{signal:AbortSignal.timeout(6000)});
    if(!reply.ok)throw Error();
    dictionary=await reply.json();
   }catch{language='es';chosen='auto'}
  }
  document.documentElement.lang=language;
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./language.css?v=1',import.meta.url);document.head.append(css);
 }
}
