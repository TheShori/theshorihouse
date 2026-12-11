import {cp,mkdir,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const path of ['index.html','404.html','styles.css','app.js','core.js','icons.js','calculator.js','admin','data','assets','.nojekyll']) await cp(path,'dist/'+path,{recursive:true});
console.log('Web preparada en dist/');
