const id='G-BLQP2LSXG1',key='shori-ga-v1';
const words={
 es:['Estadísticas','¿Permites que Google Analytics use cookies para medir visitas y uso de las herramientas?','Aceptar','Rechazar','Privacidad'],
 en:['Analytics','Allow Google Analytics cookies to measure visits and tool usage?','Accept','Reject','Privacy'],
 pt:['Estatísticas','Permite cookies do Google Analytics para medir visitas e uso das ferramentas?','Aceitar','Recusar','Privacidade'],
 fr:['Statistiques','Autoriser les cookies Google Analytics pour mesurer les visites et l’utilisation des outils ?','Accepter','Refuser','Confidentialité'],
 de:['Statistik','Google Analytics-Cookies für Besuche und Werkzeugnutzung zulassen?','Akzeptieren','Ablehnen','Datenschutz'],
 it:['Statistiche','Accetti i cookie di Google Analytics per misurare visite e uso degli strumenti?','Accetta','Rifiuta','Privacy']
};
let consent='',loaded=false,page,last,box;
try{consent=localStorage.getItem(key)||''}catch{}
function send(){
 if(consent!=='yes'||last===page)return;
 const locationURL=location.origin+'/'+page+'/';
 if(!loaded){
  loaded=true;
  window.dataLayer=window.dataLayer||[];
  window.gtag??=function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());
  window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:locationURL});
  const script=document.createElement('script');
  script.async=true;
  script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(script);
 }
 window.gtag('event','page_view',{send_to:id,page_title:document.title,page_location:locationURL,
  page_referrer:last?location.origin+'/'+last+'/':document.referrer.split(/[?#]/)[0]});
 last=page;
}
function decide(yes){
 consent=yes?'yes':'no';
 try{localStorage.setItem(key,consent)}catch{}
 box.hidden=true;
 if(yes){send();return}
 window['ga-disable-'+id]=true;
 for(const cookie of document.cookie.split(';')){
  const name=cookie.split('=')[0].trim();
  if(name==='_ga'||name==='_ga_BLQP2LSXG1')for(const domain of ['','; Domain=theshorihouse.com','; Domain='+location.hostname])
   document.cookie=name+'=; Max-Age=0; Path=/'+domain;
 }
 if(loaded)location.reload();
 else delete window['ga-disable-'+id];
}
export function measure(slug){
 if(!slug||window.top!==window||!['www.theshorihouse.com','theshorihouse.com'].includes(location.hostname)||new URLSearchParams(location.search).has('preview'))return;
 page=slug;
 const [name,question,accept,reject,privacy]=words[document.documentElement.lang]||words.es;
 if(!box){
  box=document.createElement('div');
  box.hidden=!!consent;
  const shadow=box.attachShadow({mode:'open'});
  shadow.innerHTML=`<aside aria-label="${name}"><style>aside{position:fixed;bottom:16px;left:16px;z-index:2147483000;box-sizing:border-box;width:min(410px,100vw - 32px);padding:16px;border:1px solid #536447;border-radius:16px;background:#172014;color:#f5f8ee;font:15px/1.45 system-ui;box-shadow:0 6px 32px #0007}a{color:#bef658}div{display:flex;gap:10px;margin-top:12px}button{flex:1;background:#273520;color:#c5fc65;border:1px solid #95c447;border-radius:10px;font:inherit;font-weight:700;cursor:pointer;padding:10px}</style>${question} <a href="/privacidad/">${privacy}</a><div><button>${accept}</button><button>${reject}</button></div></aside>`;
  shadow.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>decide(i===0));
  document.body.append(box);
  window.addEventListener('storage',e=>{if(e.key===key&&e.newValue!==consent)location.reload()});
 }
 const links=document.querySelector('.footer-links,.sh-footer-links');
 if(links&&!links.querySelector('[data-ga-choice]')){
  const button=document.createElement('button');
  button.type='button';button.textContent=name;button.dataset.gaChoice='';
  button.style.cssText='font:inherit;color:inherit;background:none;border:none;padding:0;cursor:pointer;text-decoration:underline';
  button.onclick=()=>{box.hidden=false;box.shadowRoot.querySelector('button').focus()};
  links.append(button);
 }
 send();
}
