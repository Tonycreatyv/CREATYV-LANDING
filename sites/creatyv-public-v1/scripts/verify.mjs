import {readFile,readdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(await readFile(path.join(root,'source-sha256.json'),'utf8'));
for(const [file,hash] of Object.entries(manifest)){const bytes=await readFile(path.join(root,'public',file));if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Baseline modificado: '+file)}
for(const page of ['index.html','santa/index.html']){
  const html=await readFile(path.join(root,'public',page),'utf8');
  for(const m of html.matchAll(/(?:src|href|poster)="([^"]+)"/g)){
    if(/^(?:https?:|data:|mailto:|#|tel:)/.test(m[1]))continue;
    const url=m[1].split('#')[0].split('?')[0];
    if(!url)continue;
    let full=url.startsWith('/')?path.join(root,'public',url):path.join(root,'public',path.dirname(page),url);
    if((await stat(full)).isDirectory())full=path.join(full,'index.html');
    await readFile(full);
  }
}
for(const file of Object.keys(manifest).filter(x=>/\.(html|css|js|svg)$/.test(x))){const text=await readFile(path.join(root,'public',file),'utf8');if(/appgprj_|appgver_|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|\b(?:ghp_|github_pat_|sb_secret_|sk-proj-)[A-Za-z0-9_]{15,}/.test(text))throw Error('Revisar dato privado: '+file)}
console.log(`PASS: ${Object.keys(manifest).length} archivos idénticos al origen; recursos y escaneo de secretos correctos.`);
