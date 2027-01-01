import type {Entry} from '../core/records'

/** An exact comparison on refresh. Include deletions and the data itself,
 * since an imported file could reuse a revision with different contents.
 * Order by the ASCII key. Different JSON property orders simply cause an
 * ordinary download. Never keep the checksum or use it for authorization. */
export function* snapshotParts(entries:Entry[]){
  const sorted=entries.slice().sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0)
  let lines:string[]=[],size=0
  for(const row of sorted){
    const text=JSON.stringify(row)
    if(lines.length&&size+text.length>192000){
      yield lines.join('\n')
      lines=[];size=0
    }
    lines.push(text)
    size+=text.length
  }
  if(lines.length)yield lines.join('\n')
}

export const snapshotText=(account:string,parts:string[])=>JSON.stringify(['workspace/v2',account,parts])

/** Bound temporary UTF-8 buffers on phones. A missing browser API or a
 * failed comparison must never make sync unavailable. */
export async function localSnapshot(account:string,entries:Entry[]){
  try{
    const engine=globalThis.crypto?.subtle
    if(!engine)return
    const encoder=new TextEncoder()
    const hash=async(text:string)=>{
      const bytes=await engine.digest('SHA-256',encoder.encode(text))
      return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
    }
    const parts:string[]=[]
    for(const text of snapshotParts(entries))parts.push(await hash(text))
    return await hash(snapshotText(account,parts))
  }catch{return}
}
