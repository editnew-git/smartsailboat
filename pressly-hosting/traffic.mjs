// Standalone post-build step. Keep editorial content, robots and sitemaps unchanged.
import {readFile,readdir,writeFile,copyFile} from 'node:fs/promises';
import {join} from 'node:path';
const {origin}=JSON.parse(await readFile('pressly-hosting/traffic.json','utf8'));
const url=new URL(origin);
if(origin!==url.origin||url.protocol!=='https:')throw Error('SITE_BINDING_CHANGED');
const tag='<script defer data-host="'+url.hostname+'" src="/pressly-traffic.js"></script>';
async function visit(dir){
  for(const e of await readdir(dir,{withFileTypes:true})){
    const file=join(dir,e.name);
    if(e.isSymbolicLink())throw Error('SITE_UNSAFE_BUILD_OUTPUT');
    if(e.isDirectory())await visit(file);
    else if(e.isFile()&&e.name.endsWith('.html')&&e.name!=='404.html'&&!file.endsWith('/404/index.html')){
      const html=await readFile(file,'utf8');
      if(!/<\/head>/i.test(html)||/<meta[^>]+http-equiv=["']?refresh/i.test(html)||html.includes(tag))continue;
      if(html.includes('src="/pressly-traffic.js"'))throw Error('SITE_TRACKER_CONFLICT');
      await writeFile(file,html.replace(/<\/head>/i,tag+'$&'));
    }
  }
}
await visit('dist');
await copyFile('pressly-hosting/collect.js','dist/pressly-traffic.js');
