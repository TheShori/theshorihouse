import './publish-pages.mjs';
import {guides} from './guides.mjs';
import {legacyRoutes} from './legacy-routes.mjs';
import {cp,mkdir,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const path of ['routes.js','sitemap.xml','robots.txt',...Object.keys(guides),'index.html','404.html','styles.css','app.js','analytics.js','banquet-offers.js','banquet.js','banquet-calc.js','banquet-data.js','banquet.css','banquete-2026','locales','language.js','language.css','core.js','icons.js','calculator.js','immunities.js','immunities.css','inmunidades','blocks.js','tool-config.js','tool.html','native-tool.js','tool-shell.js','tool-shell.css','calendar-house.css','admin','data','assets','.nojekyll','CNAME','ads.txt','monetization.js','placements.css','privacidad',...legacyRoutes]) await cp(path,'dist/'+path,{recursive:true});
console.log('Web preparada en dist/');
