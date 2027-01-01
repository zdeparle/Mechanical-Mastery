import {readFile,writeFile,readdir} from 'node:fs/promises'
import {publishEdition} from './text-edition'
import {createHash} from 'node:crypto'

type Chunk={file:string,imports?:string[],css?:string[],assets?:string[]}
export async function buildOffline(source:string){
  const map:Record<string,Chunk>=JSON.parse(await readFile('dist/.vite/manifest.json','utf8'))
  const config=JSON.parse(await readFile('vercel.json','utf8'))
  const policy=config.headers[0].headers.find((h:{key:string})=>h.key==='Content-Security-Policy').value
  const required=new Set<string>(),visited=new Set<string>()
  const include=(key:string)=>{
    if(visited.has(key))return
    visited.add(key)
    const c=map[key]
    if(!c)throw Error('Missing offline module '+key)
    required.add('/'+c.file)
    c.css?.forEach(s=>required.add('/'+s))
    c.assets?.filter(f=>f.endsWith('.woff2')&&!f.includes('KaTeX')).forEach(s=>required.add('/'+s))
    c.imports?.forEach(include)
  }
  // Saved tests include their exact question snapshots, so the exam UI can
  // restart offline without prefetching all twelve banks or any movies.
  for(const key of ['index.html','src/views/SessionPlan.tsx','src/views/Practice.tsx','src/account/Panel.tsx','src/views/Settings.tsx'])include(key)
  const files=(await readdir('dist/assets')).filter(p=>/\.(js|css|woff2)$/.test(p)).map(s=>'/assets/'+s)
  const readers=(await readdir('dist/films')).filter(p=>/^\d\d-0[1-4]\.read\.json$/.test(p)).map(s=>'/films/'+s)
  // Keep only the sizes that this browser actually used. A revised
  // drawing changes the edition even when its public path stays the same.
  const plates=(await readdir('dist/covers')).filter(p=>/^[a-z0-9-]+\.webp$/.test(p)).sort()
  const core=await readFile('scripts/service-worker.js','utf8')
  const hash=createHash('sha256').update(JSON.stringify(files)).update(core)
  // Install only the exact public shell built here. A sign-in page can
  // return 200, sometimes even with a script's original content type.
  const integrity:Record<string,string>={}
  for(const path of required){
    if(!files.includes(path))throw Error('Unknown shell dependency '+path)
    integrity[path]='sha256-'+createHash('sha256').update(await readFile('dist'+path)).digest('base64')
  }
  hash.update(JSON.stringify(integrity))
  for(const plate of plates){
    files.push('/covers/'+plate)
    hash.update(plate).update(await readFile('dist/covers/'+plate))
  }
  const textFiles=await publishEdition(await readFile('dist/handbook.json','utf8'),readers)
  hash.update(JSON.stringify(textFiles)).update(policy).update(source)
  const revision=hash.digest('hex').slice(0,16)
  const shell=source.replace('<!--spread-->','<main class="page narrow"><p>Opening the workshop from this device…</p></main>')
  const boot='const session='+JSON.stringify({revision,shell,policy,required:[...required],integrity,files:[...files,...textFiles,'/mark.svg']})+'\n'
  await writeFile('dist/sw.js',boot+core)
  console.log('Offline shell · '+required.size+' public assets. Private endpoints excluded.')
}
