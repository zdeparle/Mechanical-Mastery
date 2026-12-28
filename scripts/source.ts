import {execFileSync} from 'node:child_process'
import {extname} from 'node:path'

/** Scan the actual publishable git index. On a failure print the path and
 * reason only, never the matching text. Local SQLite and media scratch trees
 * remain private even when a developer stages files by mistake. */
const tracked=execFileSync('git',['ls-files','--stage','-z'],{encoding:'utf8'}).split('\0').filter(Boolean).map(row=>{
  const split=row.indexOf('\t')
  const [,hash,stage]=row.slice(0,split).split(' ')
  if(stage!=='0')throw Error('Resolve the unmerged index before checking publication.')
  return {hash,path:row.slice(split+1)}
})
const objects=execFileSync('git',['cat-file','--batch'],{
  input:tracked.map(x=>x.hash+'\n').join(''),maxBuffer:256*1024*1024
})
let from=0
const errors:string[]=[]
const rules:[string,RegExp][]=[
  ['private key',/-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/],
  ['credentialed URL',/https?:\/\/[^/\s:@]+:[^/\s@]+@/i],
  ['service key',/(?:gh[pousr]_|github_pat_|vercel_blob_rw_|sk-(?:proj-)?|vcp_)[A-Za-z0-9_-]{24,}|AKIA[A-Z0-9]{16}/],
  ['server credential',/(?:BLOB_READ_WRITE_TOKEN|VERCEL_TOKEN|GITHUB_TOKEN)\s*[:=]\s*["']?[a-z0-9_-]{22,}/i],
  ['personal path',/\/(?:Users|home)\/[\w.-]+\/(?:Developer|Documents|Desktop|\.codex)\//],
]
for(const {path,hash} of tracked){
  const end=objects.indexOf(10,from)
  const [oid,type,size]=objects.toString('utf8',from,end).split(' ')
  if(oid!==hash||type!=='blob'||!Number.isSafeInteger(Number(size)))throw Error('Unreadable source at '+path)
  const data=objects.subarray(end+1,end+1+Number(size))
  from=end+Number(size)+2
  if(/(^|\/)(?:\.cache|\.server|\.vercel|\.renders|\.env(?:\..+)?|node_modules|test-results|dist)(\/|$)/.test(path)&&path!=='.env.example')errors.push(path+' is private or generated')
  if(/\.(?:mp4|mov|m4v|mkv|wav|mp3|sqlite|db|p12|key|pem|log)$/i.test(path))errors.push(path+' must stay out of git')
  if(/^Mechanical_Mastery_(?:Build_Prompt|Design_Kit)/.test(path))errors.push(path+' is an owner brief')
  if(!data.includes(0)&&extname(path)!=='.woff2'){
    const text=data.toString('utf8')
    for(const [why,pattern] of rules)if(pattern.test(text))errors.push(path+' may contain a '+why)
  }
}
if(errors.length)throw Error(errors.join('\n'))
console.log('Checked '+tracked.length+' staged paths for accidental private data, media and common credential formats.')
